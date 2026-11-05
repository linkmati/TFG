"""Download PDFs listed in papers/meta.json into papers/pdfs/."""
import argparse, json, time
from pathlib import Path
import requests
from .config import META_PATH, PDF_DIR, REQUEST_DELAY, TIMEOUT, USER_AGENT, ensure_dirs, rel
HEADERS = {"User-Agent": USER_AGENT}


def download_pdf(url, destination):
    """Stream a PDF to disk atomically. Returns True on success."""
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(".part")
    try:
        with requests.get(url, headers=HEADERS, timeout=TIMEOUT, stream=True) as response:
            response.raise_for_status()
            with temporary.open("wb") as handle:
                for block in response.iter_content(chunk_size=65536):
                    if block:
                        handle.write(block)
        if temporary.stat().st_size < 1000:
            raise ValueError("downloaded file is suspiciously small")
        temporary.replace(destination)
        return True
    except (requests.RequestException, OSError, ValueError) as exc:
        print(f"[warn] download failed {url}: {exc}")
        temporary.unlink(missing_ok=True)
        return False


def run_download(meta_path=META_PATH, limit=None):
    records = json.loads(Path(meta_path).read_text(encoding="utf-8"))
    ensure_dirs()
    selected = records[:limit] if limit else records
    downloaded = 0
    for index, record in enumerate(selected, 1):
        destination = PDF_DIR / f"{record.get('id') or f'paper-{index}'}.pdf"
        if destination.exists() and destination.stat().st_size > 1000:
            record["pdf_path"] = rel(destination)
            record.pop("pdf_error", None)
            print(f"[download] {index}/{len(selected)} exists {destination.name}")
            continue
        if not record.get("pdf_url"):
            print(f"[download] {index}/{len(selected)} no pdf_url: {record.get('title', '')[:60]}")
            continue
        if download_pdf(record["pdf_url"], destination):
            record["pdf_path"] = rel(destination)
            record.pop("pdf_error", None)
            downloaded += 1
            print(f"[download] {index}/{len(selected)} ok {destination.name}")
        else:
            record["pdf_error"] = "download failed"
        time.sleep(REQUEST_DELAY)
    Path(meta_path).write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[download] {downloaded} new PDFs in {PDF_DIR}")
    return downloaded


def main():
    parser = argparse.ArgumentParser(description="Download PDFs from papers/meta.json")
    parser.add_argument("--meta", default=str(META_PATH))
    parser.add_argument("--limit", type=int, default=None)
    args = parser.parse_args()
    run_download(args.meta, args.limit)


if __name__ == "__main__":
    main()
