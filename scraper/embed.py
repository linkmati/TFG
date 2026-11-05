"""Chunk paper text, build L2-normalized embeddings, and expose cosine query()."""
import argparse, json, pickle
from datetime import datetime, timezone
from pathlib import Path
import numpy as np
from .config import (CHUNKS_PATH, EMBEDDER_PATH, EMBEDDINGS_PATH, INDEX_PATH, META_PATH,
                     ST_MODEL, ensure_dirs, resolve)

CHUNK_SIZE, CHUNK_OVERLAP = 800, 100


def chunk_text(text, size=CHUNK_SIZE, overlap=CHUNK_OVERLAP):
    text = (text or "").strip()
    if not text:
        return []
    step = max(1, size - overlap)
    return [text[start:start + size] for start in range(0, len(text), step)
            if text[start:start + size].strip()]


def paper_text(record):
    if record.get("text_path"):
        path = resolve(record["text_path"])
        if path.exists():
            return path.read_text(encoding="utf-8", errors="ignore")
    return record.get("abstract") or ""


def _normalize(matrix):
    matrix = np.asarray(matrix, dtype="float32")
    norms = np.linalg.norm(matrix, axis=1, keepdims=True)
    norms[norms == 0] = 1.0
    return matrix / norms


def _tfidf_embed(texts):
    from sklearn.feature_extraction.text import TfidfVectorizer
    vectorizer = TfidfVectorizer(max_features=384, stop_words="english", ngram_range=(1, 2))
    matrix = vectorizer.fit_transform(texts).toarray()
    with EMBEDDER_PATH.open("wb") as handle:
        pickle.dump(vectorizer, handle)
    return matrix, "tfidf"


def build_index(meta_path=None, limit=None):
    meta_path = Path(meta_path or META_PATH)
    records = json.loads(meta_path.read_text(encoding="utf-8"))
    ensure_dirs()
    selected = []
    for record in records:
        text = paper_text(record)
        if text.strip():
            selected.append((record, text))
        if limit and len(selected) >= limit:
            break
    if not selected:
        print("[embed] no text or abstracts available; nothing embedded")
        return 0
    chunks = []
    for record, text in selected:
        for number, piece in enumerate(chunk_text(text)):
            chunks.append({"id": record.get("id"), "chunk_id": number,
                           "text": piece, "vector_idx": len(chunks)})
    texts = [chunk["text"] for chunk in chunks]
    try:
        from sentence_transformers import SentenceTransformer
        vectors = SentenceTransformer(ST_MODEL).encode(
            texts, batch_size=32, normalize_embeddings=True, show_progress_bar=False)
        backend = f"sentence-transformers:{ST_MODEL}"
    except Exception as exc:  # not installed, offline model download, etc.
        print(f"[embed] sentence-transformers unavailable ({exc}); using TF-IDF")
        vectors, backend = _tfidf_embed(texts)
    vectors = _normalize(vectors)
    if vectors.shape[1] == 0:
        print("[embed] empty embedding matrix; nothing saved")
        return 0
    np.save(EMBEDDINGS_PATH, vectors)
    with CHUNKS_PATH.open("w", encoding="utf-8") as handle:
        for chunk in chunks:
            handle.write(json.dumps(chunk, ensure_ascii=False) + "\n")
    index = {"backend": backend, "dim": int(vectors.shape[1]), "count": len(chunks),
             "papers": sorted({chunk["id"] for chunk in chunks}),
             "created": datetime.now(timezone.utc).isoformat()}
    INDEX_PATH.write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[embed] {len(chunks)} chunks from {len(selected)} papers -> {EMBEDDINGS_PATH}")
    return len(chunks)


def query(text, k=10):
    """Return the top-k chunks by cosine similarity (vectors are L2-normalized)."""
    try:
        index = json.loads(INDEX_PATH.read_text(encoding="utf-8"))
        vectors = np.load(EMBEDDINGS_PATH)
    except (OSError, ValueError):
        return []
    backend = index.get("backend", "")
    try:
        if backend.startswith("sentence-transformers:"):
            from sentence_transformers import SentenceTransformer
            vector = SentenceTransformer(backend.split(":", 1)[1]).encode(
                [text], normalize_embeddings=True)[0]
        elif backend == "tfidf":
            with EMBEDDER_PATH.open("rb") as handle:
                vector = pickle.load(handle).transform([text]).toarray()[0]
            norm = np.linalg.norm(vector)
            vector = vector / norm if norm else vector
        else:
            return []
    except Exception as exc:
        print(f"[warn] query embedding failed: {exc}")
        return []
    scores = vectors @ np.asarray(vector, dtype="float32")
    order = np.argsort(scores)[::-1][:max(1, min(k, len(scores)))]
    try:
        chunk_lines = CHUNKS_PATH.read_text(encoding="utf-8").splitlines()
    except OSError:
        return []
    chunks = [json.loads(line) for line in chunk_lines if line.strip()]
    by_index = {chunk["vector_idx"]: chunk for chunk in chunks}
    return [{**by_index[int(pos)], "score": float(scores[pos])}
            for pos in order if int(pos) in by_index]


def main():
    parser = argparse.ArgumentParser(description="Build chunk embeddings and search index")
    parser.add_argument("--meta", default=None)
    parser.add_argument("--limit", type=int, default=None)
    args = parser.parse_args()
    build_index(args.meta, args.limit)


if __name__ == "__main__":
    main()
