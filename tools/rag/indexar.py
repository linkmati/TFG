#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Construye el indice local del RAG de SOTS.

Fase 1 (siempre): BM25 en Python estandar sobre tools/rag/indice/corpus.jsonl.
Fase 2 (opcional): embeddings via Ollama.

Modelo primario:  bge-m3:latest
Modelo fallback:  nomic-embed-text

Salidas, todas dentro de tools/rag/indice/:
  - bm25.json       (vocabulario, postings, idf y metadatos)
  - vectores.jsonl  (un vector por chunk; pesado, esta en .gitignore local)
  - embed_meta.json (modelo, dimension, huella del corpus)

Uso:
    python tools/rag/indexar.py
    python tools/rag/indexar.py --no-embeddings
    python tools/rag/indexar.py --timeout 5
"""

from __future__ import annotations

import argparse
import json
import math
import os
import sys
import time
import urllib.error
import urllib.request
from collections import Counter, defaultdict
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
PRIMARY_MODEL = "bge-m3:latest"
FALLBACK_MODEL = "nomic-embed-text"
DEFAULT_TIMEOUT = 5.0


def now_iso() -> str:
    value = time.time()
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(value))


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
    """Llama al endpoint /api/embeddings de Ollama (formato prompt/embedding)."""
    payload = http_json(
        OLLAMA_URL + "/api/embeddings",
        {"model": model, "prompt": text},
        timeout=timeout,
    )
    embedding = payload.get("embedding")
    if not isinstance(embedding, list) or not embedding:
        raise RuntimeError("respuesta de Ollama sin campo embedding")
    return [float(value) for value in embedding]


def ollama_models(timeout: float = 3.0):
    """Lista de modelos instalados, o [] si Ollama no responde."""
    try:
        payload = http_json(OLLAMA_URL + "/api/tags", timeout=timeout)
        return [item.get("name", "") for item in payload.get("models", [])]
    except Exception:
        return []


def build_bm25(chunks):
    """BM25 Okapi con postings term -> {indice_doc: tf}."""
    doc_ids = []
    doc_lengths = []
    docs = []
    postings = defaultdict(dict)
    document_frequency = Counter()
    total_tokens = 0

    for index, chunk in enumerate(chunks):
        tokens = corpus_mod.tokenize(chunk["text"])
        frequencies = Counter(tokens)
        doc_ids.append(chunk["id"])
        doc_lengths.append(len(tokens))
        total_tokens += len(tokens)
        docs.append(
            {
                "id": chunk["id"],
                "path": chunk["path"],
                "start_line": chunk["start_line"],
                "end_line": chunk["end_line"],
                "heading": chunk.get("heading", ""),
            }
        )
        for term, count in frequencies.items():
            postings[term][str(index)] = count
            document_frequency[term] += 1

    total_docs = len(chunks)
    average_length = (total_tokens / total_docs) if total_docs else 0.0

    idf = {}
    for term, frequency in document_frequency.items():
        idf[term] = math.log(
            1.0 + (total_docs - frequency + 0.5) / (frequency + 0.5)
        )

    return {
        "version": 1,
        "generado": now_iso(),
        "k1": 1.5,
        "b": 0.75,
        "N": total_docs,
        "avgdl": average_length,
        "fingerprint": corpus_mod.corpus_fingerprint(chunks),
        "doc_ids": doc_ids,
        "doc_len": doc_lengths,
        "docs": docs,
        "df": dict(document_frequency),
        "idf": idf,
        "postings": {term: dict(values) for term, values in postings.items()},
    }


def save_bm25(payload):
    INDEX_DIR.mkdir(parents=True, exist_ok=True)
    tmp = BM25_PATH.with_name(BM25_PATH.name + ".tmp")
    tmp.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    tmp.replace(BM25_PATH)


def embed_chunks(chunks, model: str, timeout: float, limit: int = 0):
    target = chunks[:limit] if limit and limit > 0 else chunks
    vectors = []
    failures = []
    total = len(target)

    for position, chunk in enumerate(target, start=1):
        last_error = None
        embedding = None
        for _attempt in range(2):
            try:
                embedding = ollama_embed(chunk["text"], model, timeout=timeout)
                break
            except Exception as error:  # noqa: BLE001 - se informa y se reintenta una vez
                last_error = error
        if embedding is None:
            failures.append({"id": chunk["id"], "error": str(last_error)})
            print("  [aviso] chunk omitido %s: %s" % (chunk["id"], last_error))
            continue

        vectors.append(
            {
                "id": chunk["id"],
                "path": chunk["path"],
                "start_line": chunk["start_line"],
                "end_line": chunk["end_line"],
                "model": model,
                "dim": len(embedding),
                "vector": embedding,
            }
        )
        if position % 10 == 0 or position == total:
            print("  embeddings: %d/%d" % (position, total))

    return vectors, failures


def embed_with_fallback(chunks, timeout: float, limit: int, preferred: str):
    candidates = []
    for model in (preferred, PRIMARY_MODEL, FALLBACK_MODEL):
        if model and model not in candidates:
            candidates.append(model)

    installed = ollama_models(timeout=min(3.0, timeout))
    if installed:
        print("  modelos Ollama detectados: %s" % ", ".join(installed[:8]))

    errors = []
    for model in candidates:
        try:
            print("  probando modelo: %s" % model)
            # Precalentado acotado: la primera carga del modelo puede superar el
            # timeout corto de las peticiones normales.
            ollama_embed("ok", model, timeout=max(timeout, 15.0))
            vectors, failures = embed_chunks(
                chunks, model, timeout=timeout, limit=limit
            )
            if not vectors:
                raise RuntimeError("no se genero ningun vector")
            return model, vectors, failures
        except Exception as error:  # noqa: BLE001 - se prueba el siguiente modelo
            errors.append("%s: %s" % (model, error))
            print("  [aviso] %s no disponible: %s" % (model, error))

    raise RuntimeError(" | ".join(errors))


def save_vectors(model: str, chunks, vectors, failures=None):
    failures = failures or []
    INDEX_DIR.mkdir(parents=True, exist_ok=True)
    tmp = VECTORS_PATH.with_name(VECTORS_PATH.name + ".tmp")
    with tmp.open("w", encoding="utf-8", newline="\n") as handle:
        for vector in vectors:
            handle.write(
                json.dumps(vector, ensure_ascii=False, separators=(",", ":")) + "\n"
            )
    tmp.replace(VECTORS_PATH)

    complete = len(vectors) == len(chunks) and not failures
    meta = {
        "generado": now_iso(),
        "modelo": model,
        "dim": vectors[0]["dim"] if vectors else 0,
        "count": len(vectors),
        "chunks": len(chunks),
        "completo": complete,
        "fallidos": failures,
        "fingerprint": corpus_mod.corpus_fingerprint(chunks),
        "endpoint": OLLAMA_URL + "/api/embeddings",
    }
    EMBED_META_PATH.write_text(
        json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return meta


def main(argv=None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except AttributeError:
        pass

    parser = argparse.ArgumentParser(
        description="Construye BM25 y, opcionalmente, embeddings para el RAG de SOTS."
    )
    parser.add_argument(
        "--no-embeddings",
        action="store_true",
        help="Solo construye bm25.json (no llama a Ollama).",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=DEFAULT_TIMEOUT,
        help="Timeout en segundos por peticion a Ollama (por defecto 5).",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=0,
        help="Limita el numero de chunks a embeber (solo para pruebas).",
    )
    parser.add_argument(
        "--model",
        default=PRIMARY_MODEL,
        help="Modelo de embeddings preferido (por defecto bge-m3:latest).",
    )
    args = parser.parse_args(argv)

    print("Indexando corpus SOTS...")
    files, chunks, manifest = corpus_mod.build_corpus(write=True)
    print("  archivos: %d" % len(files))
    print("  chunks:   %d" % len(chunks))
    print("  tokens:   %d (estimados)" % manifest["totales"]["tokens_estimados"])

    if not chunks:
        print("[error] El corpus esta vacio; revisa la politica de corpus.py.")
        return 1

    print("Construyendo BM25...")
    bm25 = build_bm25(chunks)
    save_bm25(bm25)
    print(
        "  bm25.json: %d documentos, %d terminos, %.1f KB"
        % (bm25["N"], len(bm25["postings"]), BM25_PATH.stat().st_size / 1024.0)
    )

    if args.no_embeddings:
        print("Embeddings omitidos (--no-embeddings). consultar.py usara BM25-only.")
        return 0

    print("Calculando embeddings con Ollama en %s (timeout %.1fs)..." % (
        OLLAMA_URL,
        args.timeout,
    ))
    try:
        model, vectors, failures = embed_with_fallback(
            chunks, timeout=args.timeout, limit=args.limit, preferred=args.model
        )
    except Exception as error:  # noqa: BLE001 - BM25 sigue siendo util
        print("[aviso] No se pudieron calcular embeddings: %s" % error)
        print("[aviso] El indice BM25 queda listo; consultar.py hara fallback BM25-only.")
        return 0

    meta = save_vectors(model, chunks, vectors, failures)
    print(
        "  vectores.jsonl: %d vectores de %d dimensiones (modelo %s)"
        % (meta["count"], meta["dim"], meta["modelo"])
    )
    if not meta["completo"]:
        if failures:
            print(
                "[aviso] %d chunks sin vector; el indice hibrido no se usara."
                % len(failures)
            )
        else:
            print(
                "[aviso] Indice de vectores incompleto (--limit); no se usara en consultas."
            )
    print("Indice listo.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
