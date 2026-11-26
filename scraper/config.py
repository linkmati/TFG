"""Shared configuration and helpers for the TFG paper scraper."""
import hashlib, os, re
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DATA_DIR = Path(os.environ.get("TFG_DATA_DIR", ROOT / "papers")).expanduser().resolve()
PDF_DIR, TXT_DIR = DATA_DIR / "pdfs", DATA_DIR / "txt"
META_PATH, EMBEDDINGS_PATH = DATA_DIR / "meta.json", DATA_DIR / "embeddings.npy"
CHUNKS_PATH, INDEX_PATH = DATA_DIR / "chunks.jsonl", DATA_DIR / "index.json"
EMBEDDER_PATH, GAPS_REPORT = DATA_DIR / "embedder.pkl", DATA_DIR / "gaps_report.md"
SPECTER_PATH, PAPER_IDS_PATH = DATA_DIR / "specter.npy", DATA_DIR / "paper_ids.json"
UMAP_PATH, UMAP_CSV_PATH = DATA_DIR / "umap.npy", DATA_DIR / "umap.csv"
CLUSTERS_PATH, TDA_REPORT = DATA_DIR / "clusters.jsonl", DATA_DIR / "tda_report.md"
ARXIV_MAX = OPENALEX_MAX = 50
OPENALEX_PER_PAGE, OPENALEX_TARGET = 200, 3000
SPECTER2_MODEL = "allenai/specter2_base"
UMAP_N, UMAP_N_NEIGHBORS, HDBSCAN_MIN, TDA_MAXDIM = 2, 15, 15, 1
S2_MAX, TIMEOUT, REQUEST_DELAY = 25, 20, 0.4
ARXIV_API = "https://export.arxiv.org/api/query"
OPENALEX_API = "https://api.openalex.org/works"
S2_API = "https://api.semanticscholar.org/graph/v1/paper/search"
USER_AGENT = "TFG-Balance-Scraper/1.0 (academic research)"
MAILTO = os.environ.get("OPENALEX_MAILTO", "tfg-research@example.com")
DEFAULT_SOURCES, ST_MODEL = ("arxiv", "openalex"), "all-MiniLM-L6-v2"
# TTRPG systems, mathematical combat models and AI/ML game balancing.
QUERY_CLUSTERS = [
    "tabletop role-playing game balance machine learning",
    "Dungeons Dragons combat Markov chain",
    "Lanchester tabletop RPG game balance",
    "MAP-Elites game design quality diversity",
    "DungeonBench tactical reasoning large language model",
    "monster difficulty prediction role-playing game",
    "game balancing Bayesian optimization",
    "Monte Carlo tree search role-playing game combat",
    "reinforcement learning dynamic difficulty adjustment",
    "automated game rule design large language model",
    "symbolic regression game design",
    "probabilistic model tabletop combat simulation",
    "calibration win probability game balance",
    "multi-system comparative role-playing game taxonomy",
    "inverse design game mechanics Bayesian optimization",
]


def ensure_dirs():
    for folder in (DATA_DIR, PDF_DIR, TXT_DIR):
        folder.mkdir(parents=True, exist_ok=True)


def rel(path):
    """Store paths relative to the repo root when possible."""
    try:
        return str(Path(path).relative_to(ROOT))
    except ValueError:
        return str(path)


def resolve(path):
    path = Path(path).expanduser()
    return path if path.is_absolute() else ROOT / path


def paper_id(record):
    """Stable, filesystem-safe id: arXiv > DOI > OpenAlex > S2 > title hash."""
    ids = record.get("ids") or {}
    if ids.get("arxiv"):
        raw = "arxiv-" + re.sub(r"v\d+$", "", ids["arxiv"])
    elif ids.get("doi"):
        raw = ids["doi"].replace("https://doi.org/", "")
    elif ids.get("openalex"):
        raw = ids["openalex"].rsplit("/", 1)[-1]
    elif ids.get("s2"):
        raw = "s2-" + str(ids["s2"])
    else:
        raw = hashlib.sha1((record.get("title") or "untitled").lower().encode()).hexdigest()[:12]
    safe = re.sub(r"[^A-Za-z0-9._-]+", "-", raw).strip("-")
    return safe[:90] or hashlib.sha1(repr(record).encode()).hexdigest()[:12]
