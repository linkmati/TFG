"""End-to-end pipeline: search -> download -> parse -> embed -> gap report."""
import argparse, json
from pathlib import Path
from .config import DEFAULT_SOURCES, META_PATH
from .download import run_download
from .embed import build_index
from .gaps import build_report
from .read_parse import run_parse
from .search import save_meta, search_all


def main():
    parser = argparse.ArgumentParser(description="Run the full paper scraper pipeline")
    parser.add_argument("--limit", type=int, default=None,
                        help="cap corpus size (use 3-5 for a smoke test)")
    parser.add_argument("--max", type=int, default=None, help="max results per query per source")
    parser.add_argument("--query", action="append", help="override query cluster (repeatable)")
    parser.add_argument("--sources", default=",".join(DEFAULT_SOURCES))
    parser.add_argument("--meta", default=str(META_PATH))
    parser.add_argument("--skip-search", action="store_true",
                        help="reuse existing meta.json (offline stage testing)")
    args = parser.parse_args()
    meta_path = Path(args.meta)
    if args.skip_search:
        try:
            records = json.loads(meta_path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            records = []
        print(f"[pipeline] using {len(records)} records from {meta_path}")
    else:
        per_query = args.max or (min(args.limit, 5) if args.limit else None)
        try:
            records = search_all(args.query, per_query, args.sources.split(","), meta_path)
        except Exception as exc:
            print(f"[pipeline] search failed: {exc}")
            records = []
    if args.limit:
        save_meta(records[:args.limit], meta_path)
    stages = (("download", lambda: run_download(meta_path, args.limit)),
              ("parse", lambda: run_parse(meta_path, args.limit)),
              ("embed", lambda: build_index(meta_path, args.limit)),
              ("gaps", lambda: build_report(meta_path)))
    for label, stage in stages:
        try:
            stage()
        except Exception as exc:
            print(f"[pipeline] {label} stage failed: {exc}")
    print("[pipeline] done")


if __name__ == "__main__":
    main()
