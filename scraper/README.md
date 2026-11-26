# TFG paper scraper

Offline-tolerant literature pipeline for the TFG on mathematical balance in TTRPGs.
It searches arXiv and OpenAlex (Semantic Scholar optional), deduplicates papers,
downloads PDFs, extracts text, builds a small cosine index and reports coverage
against `GAP-1..GAP-6` from `docs/04_Estado_del_Arte_Huecos_y_Alternativas_TFG.md`.

## Setup

Run from the TFG root (the folder containing `scraper/`):

```bash
python3 -m pip install -r scraper/requirements.txt
# optional semantic embeddings; without it the pipeline uses TF-IDF
python3 -m pip install sentence-transformers
```

## Commands

```bash
# 1. Search all query clusters -> papers/meta.json
python3 -m scraper.search
python3 -m scraper.search --bulk --target 3000
python3 -m scraper.search --sources arxiv --max 5 --out papers/meta.json

# 2. Download PDFs (skips existing files)
python3 -m scraper.download --limit 10

# 3. Extract text with pypdf (falls back to raw bytes)
python3 -m scraper.read_parse --limit 10

# 4. SPECTER2 embeddings -> papers/specter.npy + papers/paper_ids.json
python3 -m scraper.embed_specter

# 5. UMAP + HDBSCAN + persistent homology (beta1) -> papers/umap.npy,
#    papers/umap.csv, papers/clusters.jsonl and papers/tda_report.md
python3 -m scraper.analysis

# Full pipeline; --bulk --target 3000 collects the corpus and --use-specter
# switches from the legacy TF-IDF embedder to scraper/embed_specter.py
python3 -m scraper.pipeline --limit 3
python3 -m scraper.pipeline --bulk --target 3000 --use-specter
python3 -m scraper.pipeline --limit 3 --skip-search   # reuse an existing corpus

# 6. SOTS v0.14 reference kernel (pure NumPy, deterministic with a seed)
python3 -m scraper.sim_kernel
```

`--bulk` enables broad OpenAlex paging, `--target` sets the corpus size,
`--use-specter` selects `scraper/embed_specter.py` (SPECTER2) instead of the
legacy TF-IDF embedder and `--skip-search` reuses `papers/meta.json`.

All data lives under `papers/` by default:

```text
papers/meta.json         paper metadata + paths + char counts
papers/pdfs/<id>.pdf     downloaded PDFs
papers/txt/<id>.txt      extracted text
papers/specter.npy       SPECTER2 paper vectors
papers/paper_ids.json    row -> paper id mapping for specter.npy
papers/umap.npy          2-D UMAP projection
papers/umap.csv          UMAP coordinates + cluster labels
papers/clusters.jsonl    HDBSCAN cluster/noise assignments
papers/tda_report.md     clusters, beta1 loops, voids, GAP coverage
papers/top500_gap.md     strict GAP counts over the top-500 papers
papers/semantic_top500.md  SPECTER2-centroid top-500 slice check (overlap, noise, Void 3)
papers/qd_check.md       MAP-Elites/QD metadata audit (arXiv 2511.19626)
papers/embeddings.npy    legacy TF-IDF/all-MiniLM chunk vectors
papers/chunks.jsonl      legacy id, chunk_id, text, vector_idx
papers/index.json        legacy backend, dimension, papers, count
papers/gaps_report.md    legacy GAP-1..6 coverage report
```

`papers/semantic_top500.md` is produced from `papers/specter.npy` + `papers/paper_ids.json`
(L2-normalised vectors, cosine to the corpus centroid, NumPy only) and
`papers/qd_check.md` is generated from `papers/meta.json` plus a live arXiv lookup; both
record their inputs and method in the report header. `scraper/sim_kernel.py` is the
pure-NumPy SOTS v0.14 reference kernel (coupled PS/AG, ReLU truncation, Expuesto
transition); `python3 -m scraper.sim_kernel` runs its smoke check.

Set `TFG_DATA_DIR=/some/path` to redirect all data (useful for tests).

## API usage

```python
from scraper.embed import query
for hit in query("Markov chain combat attrition", k=5):
    print(hit["id"], round(hit["score"], 3), hit["text"][:100])
```

`scraper.gaps` combines keyword hits (title + abstract, or extracted text if the
abstract is missing) with embedding similarity, so it still produces a report
when every download fails. Network errors are printed as warnings and never
abort the run. Semantic Scholar is opt-in because it rate-limits aggressively:
`--sources arxiv,openalex,semanticscholar`.
