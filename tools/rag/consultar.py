#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Consulta el RAG local de SOTS.

Flujo:
  1. BM25 sobre corpus.jsonl -> top N candidatos (20 por defecto).
  2. Si hay vectores y Ollama responde: rerank por similitud coseno con bge-m3.
  3. Si Ollama no responde o faltan vectores: fallback a BM25-only con aviso.

Uso:
    python tools/rag/consultar.py "¿Cómo gana RC Vanguardia?" --top 5
    python tools/rag/consultar.py "reglas de iniciativa" --top 5 --bm25-only
"""

from __future__ import annotations

import argparse
import json
import math
import os
import sys
import time
import urllib.request
from pathlib import Path

RAG_DIR = Path(__file__).resolve().parent
if str(RAG_DIR) not in sys.path:
    sys.path.insert(0, str(RAG_DIR))

import corpus as corpus_mod  # noqa: E402

INDEX_DIR = corpus_mod.INDEX_DIR
BM25_PATH = INDEX_DIR / "bm25.json"
VECTORS_PATH = INDEX_DIR / "vectores.jsonl"
EMBED_META_PATH = INDEX_DIR / "embed_meta.json"

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434").rstrip("/")
DEFAULT_TIMEOUT = 5.0


def http_json(url: str, payload=None, timeout: float = 5.0):
    data = None
    headers = {"Accept": "application/json"}
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(
        url, data=data, headers=headers, method="POST" if data is not None else "GET"
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8"))


def ollama_embed(text: str, model: str, timeout: float = 5.0):
    payload = http_json(
        OLLAMA_URL + "/api/embeddings",
        {"model": model, "prompt": text},
        timeout=timeout,
    )
    embedding = payload.get("embedding")
    if not isinstance(embedding, list) or not embedding:
        raise RuntimeError("respuesta de Ollama sin campo embedding")
    return [float(value) for value in embedding]


def load_bm25(chunks):
    """Carga bm25.json o lo reconstruye en memoria si falta o esta desactualizado."""
    if BM25_PATH.is_file():
        try:
            with BM25_PATH.open("r", encoding="utf-8") as handle:
                payload = json.load(handle)
            expected = corpus_mod.corpus_fingerprint(chunks)
            if (
                payload.get("N") == len(chunks)
                and payload.get("fingerprint") == expected
                and len(payload.get("doc_ids", [])) == len(chunks)
            ):
                return payload, ""
            reason = "bm25.json desactualizado; reconstruyendo en memoria"
        except Exception as error:  # noqa: BLE001 - se reconstruye
            reason = "no se pudo leer bm25.json (%s); reconstruyendo en memoria" % error
    else:
        reason = "bm25.json no existe; reconstruyendo en memoria"

    import indexar  # import local: solo se necesita para reconstruir

    return indexar.build_bm25(chunks), reason


def load_vectors(chunks):
    """Devuelve (meta, vectores) solo si el indice vectorial es valido y completo."""
    if not VECTORS_PATH.is_file() or not EMBED_META_PATH.is_file():
        return None, "no hay indice de vectores"
    try:
        meta = json.loads(EMBED_META_PATH.read_text(encoding="utf-8"))
    except Exception as error:  # noqa: BLE001
        return None, "embed_meta.json ilegible (%s)" % error

    if not meta.get("completo"):
        return None, "indice de vectores incompleto"
    if meta.get("fingerprint") != corpus_mod.corpus_fingerprint(chunks):
        return None, "vectores desactualizados respecto al corpus"

    vectors = {}
    try:
        with VECTORS_PATH.open("r", encoding="utf-8") as handle:
            for line in handle:
                line = line.strip()
                if not line:
                    continue
                record = json.loads(line)
                vectors[record["id"]] = record["vector"]
    except Exception as error:  # noqa: BLE001
        return None, "vectores.jsonl ilegible (%s)" % error

    if len(vectors) != len(chunks):
        return None, "numero de vectores (%d) distinto de chunks (%d)" % (
            len(vectors),
            len(chunks),
        )
    return meta, vectors


def bm25_rank(question: str, bm25, limit: int = 20):
    query_terms = list(dict.fromkeys(corpus_mod.tokenize(question)))
    total_docs = int(bm25.get("N", 0))
    if not query_terms or not total_docs:
        return []

    scores = [0.0] * total_docs
    k1 = float(bm25.get("k1", 1.5))
    b = float(bm25.get("b", 0.75))
    average_length = float(bm25.get("avgdl", 0.0)) or 1.0
    idf = bm25.get("idf", {})
    postings = bm25.get("postings", {})
    lengths = bm25.get("doc_len", [])

    for term in query_terms:
        term_postings = postings.get(term)
        if not term_postings:
            continue
        weight = float(idf.get(term, 0.0))
        for index_text, frequency in term_postings.items():
            index = int(index_text)
            length = float(lengths[index]) if index < len(lengths) else 0.0
            denominator = frequency + k1 * (
                1.0 - b + b * length / average_length
            )
            if denominator:
                scores[index] += weight * frequency * (k1 + 1.0) / denominator

    order = sorted(range(total_docs), key=lambda idx: scores[idx], reverse=True)
    return [(idx, scores[idx]) for idx in order[:limit] if scores[idx] > 0.0]


def cosine(left, right) -> float:
    if not left or not right or len(left) != len(right):
        return -1.0
    dot = 0.0
    left_norm = 0.0
    right_norm = 0.0
    for a, b in zip(left, right):
        dot += a * b
        left_norm += a * a
        right_norm += b * b
    if left_norm <= 0.0 or right_norm <= 0.0:
        return -1.0
    return dot / (math.sqrt(left_norm) * math.sqrt(right_norm))


def fragmento(text: str, max_length: int = 500) -> str:
    flat = " ".join(text.split())
    if len(flat) <= max_length:
        return flat
    return flat[:max_length].rstrip() + "..."


def main(argv=None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except AttributeError:
        pass

    parser = argparse.ArgumentParser(
        description="Consulta el RAG local de SOTS (BM25 + embeddings opcionales)."
    )
    parser.add_argument("pregunta", nargs="+", help="Pregunta o terminos a buscar.")
    parser.add_argument("--top", type=int, default=5, help="Resultados a mostrar (5).")
    parser.add_argument(
        "--candidatos",
        type=int,
        default=20,
        help="Candidatos BM25 que pasan al rerank por coseno (20).",
    )
    parser.add_argument(
        "--bm25-only",
        action="store_true",
        help="No llama a Ollama; ordena solo por BM25.",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=DEFAULT_TIMEOUT,
        help="Timeout en segundos para Ollama (5).",
    )
    args = parser.parse_args(argv)

    question = " ".join(args.pregunta).strip()
    if not question:
        print("[error] La pregunta esta vacia.")
        return 2

    started = time.perf_counter()
    chunks = corpus_mod.load_chunks()
    if chunks is None:
        print("[info] No hay corpus indexado; construyendo tools/rag/indice/corpus.jsonl...")
        _files, chunks, _manifest = corpus_mod.build_corpus(write=True)
    if not chunks:
        print("[error] El corpus esta vacio. Ejecuta python tools/rag/corpus.py.")
        return 2

    bm25, bm25_note = load_bm25(chunks)
    if bm25_note:
        print("[aviso] %s. Ejecuta python tools/rag/indexar.py para persistirlo." % bm25_note)

    candidate_pairs = bm25_rank(question, bm25, limit=max(1, args.candidatos))
    candidates = [index for index, _score in candidate_pairs]
    bm25_scores = {index: score for index, score in candidate_pairs}
    by_id = {chunk["id"]: chunk for chunk in chunks}

    hybrid = False
    model = ""
    vectors = None
    query_vector = None
    fallback_reason = ""

    if args.bm25_only:
        fallback_reason = "solicitado con --bm25-only"
    else:
        meta, vector_data = load_vectors(chunks)
        if meta is None:
            fallback_reason = vector_data
            print("[aviso] %s. Fallback solo BM25." % fallback_reason)
        else:
            model = meta.get("modelo", "")
            print("[info] Generando embedding de la consulta con %s..." % model)
            try:
                query_vector = ollama_embed(question, model, timeout=args.timeout)
                if len(query_vector) != int(meta.get("dim", 0)):
                    raise RuntimeError(
                        "dimension %d != %d" % (len(query_vector), meta.get("dim", 0))
                    )
                vectors = vector_data
                hybrid = True
            except Exception as error:  # noqa: BLE001 - fallback BM25
                fallback_reason = "Ollama no responde o fallo (%s)" % error
                print("[aviso] %s. Fallback solo BM25." % fallback_reason)

    results = []
    if hybrid and vectors is not None and candidates:
        vector_map = vectors
        reranked = []
        for index in candidates:
            chunk_id = bm25["doc_ids"][index]
            similarity = cosine(query_vector, vector_map.get(chunk_id))
            reranked.append((index, bm25_scores.get(index, 0.0), similarity))
        reranked.sort(key=lambda item: item[2], reverse=True)
        results = reranked[: max(1, args.top)]
    else:
        results = [
            (index, bm25_scores.get(index, 0.0), None)
            for index in candidates[: max(1, args.top)]
        ]

    mode = "hibrido BM25 + coseno (%s)" % model if hybrid else "BM25 solo"
    print()
    print("Consulta: %s" % question)
    print("Modo: %s" % mode)
    if not hybrid and fallback_reason:
        print("Motivo del fallback: %s" % fallback_reason)
    print("Candidatos BM25: %d | resultados: %d" % (len(candidates), len(results)))
    print()

    if not results:
        print("Sin coincidencias. Prueba otros terminos o reindexa con:")
        print("  python tools/rag/indexar.py")
        return 0

    for position, (index, bm25_score, similarity) in enumerate(results, start=1):
        doc = bm25["docs"][index]
        chunk = by_id.get(bm25["doc_ids"][index], {})
        print(
            "%d. %s:%d  (lineas %d-%d)"
            % (
                position,
                doc["path"],
                int(doc["start_line"]),
                int(doc["start_line"]),
                int(doc["end_line"]),
            )
        )
        if similarity is not None:
            print(
                "   coseno: %.3f | bm25: %.2f" % (similarity, bm25_score)
            )
        else:
            print("   bm25: %.2f" % bm25_score)
        heading = doc.get("heading") or chunk.get("heading")
        if heading:
            print("   Encabezado: %s" % heading)
        snippet = fragmento(chunk.get("text", ""), max_length=500)
        if snippet:
            print("   Fragmento: %s" % snippet)
        print()

    elapsed_ms = (time.perf_counter() - started) * 1000.0
    print("Tiempo: %.0f ms" % elapsed_ms)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
