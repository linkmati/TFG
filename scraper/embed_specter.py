"""Paper-level SPECTER2 embeddings with MiniLM / TF-IDF fallbacks."""
import argparse, json
from pathlib import Path
import numpy as np
from .config import (META_PATH, PAPER_IDS_PATH, SPECTER2_MODEL, SPECTER_PATH, ST_MODEL,
                     ensure_dirs, paper_id)
from .embed import _normalize


def paper_text(record):
    """SPECTER2 input format: title [SEP] abstract."""
    title = (record.get("title") or "").strip()
    abstract = (record.get("abstract") or "").strip()
    return f"{title} [SEP] {abstract}" if abstract else title


def _specter2(texts, model_name=SPECTER2_MODEL):
    import torch
    from transformers import AutoModel, AutoTokenizer
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = AutoModel.from_pretrained(model_name).eval()
    vectors = []
    with torch.no_grad():
        for start in range(0, len(texts), 16):
            batch = tokenizer(texts[start:start + 16], padding=True, truncation=True,
                              max_length=512, return_tensors="pt")
            hidden = model(**batch).last_hidden_state
            vectors.append(hidden[:, 0, :].cpu().numpy())  # CLS pooling (SPECTER2)
    return np.vstack(vectors), f"specter2:{model_name}"


def _minilm(texts):
    from sentence_transformers import SentenceTransformer
    vectors = SentenceTransformer(ST_MODEL).encode(
        texts, batch_size=32, normalize_embeddings=True, show_progress_bar=False)
    return vectors, f"minilm:{ST_MODEL}"


def _tfidf(texts):
    from sklearn.feature_extraction.text import TfidfVectorizer
    matrix = TfidfVectorizer(max_features=768, stop_words="english",
                             ngram_range=(1, 2)).fit_transform(texts).toarray()
    return matrix, "tfidf:fallback"


def build_paper_vectors(meta_path=None, model=SPECTER2_MODEL, limit=None):
    """Embed one vector per paper -> papers/specter.npy + paper_ids.json."""
    meta_path = Path(meta_path or META_PATH)
    records = json.loads(meta_path.read_text(encoding="utf-8"))
    if limit:
        records = records[:limit]
    records = [record for record in records if paper_text(record).strip()]
    if not records:
        print("[specter] no papers with title/abstract; nothing saved")
        return 0
    texts = [paper_text(record) for record in records]
    vectors, backend = None, "unknown"
    for name, builder in (("SPECTER2", lambda: _specter2(texts, model)),
                          ("MiniLM", lambda: _minilm(texts)),
                          ("TF-IDF", lambda: _tfidf(texts))):
        try:
            vectors, backend = builder()
            break
        except Exception as exc:  # missing deps/model download/offline
            print(f"[specter] {name} unavailable ({type(exc).__name__}: {exc})")
    if vectors is None:
        print("[specter] no embedding backend available; nothing saved")
        return 0
    vectors = _normalize(vectors)
    if vectors.shape[1] == 0:
        print("[specter] empty embedding matrix; nothing saved")
        return 0
    ensure_dirs()
    np.save(SPECTER_PATH, vectors)
    payload = {"model": backend, "dim": int(vectors.shape[1]), "count": len(records),
               "paper_ids": [record.get("id") or paper_id(record) for record in records]}
    PAPER_IDS_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2),
                              encoding="utf-8")
    print(f"[specter] {len(records)} paper vectors ({backend}, dim {vectors.shape[1]}) "
          f"-> {SPECTER_PATH}")
    return len(records)


def main():
    parser = argparse.ArgumentParser(description="Build one SPECTER2 vector per paper")
    parser.add_argument("--meta", default=None)
    parser.add_argument("--model", default=SPECTER2_MODEL)
    parser.add_argument("--limit", type=int, default=None)
    args = parser.parse_args()
    build_paper_vectors(args.meta, args.model, args.limit)


if __name__ == "__main__":
    main()
