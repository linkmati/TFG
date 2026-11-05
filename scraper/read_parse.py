"""Extract clean text from downloaded PDFs with pypdf (raw fallback)."""
import argparse, json, re
from pathlib import Path
from .config import META_PATH, TXT_DIR, ensure_dirs, rel, resolve
try:
    from pypdf import PdfReader
except ImportError:  # keeps the pipeline runnable without pypdf installed
    PdfReader = None


def clean_text(text):
    text = (text or "").replace("\x00", " ")
    text = re.sub(r"-\n(?=[a-z])", "", text)       # de-hyphenate line breaks
    text = re.sub(r"[ \t]+", " ", text)
    return re.sub(r"\n\s*\n+", "\n\n", text).strip()


def extract_text(pdf_path):
    """Try pypdf first; fall back to decoding the raw bytes."""
    if PdfReader is not None:
        try:
            reader = PdfReader(str(pdf_path))
            text = "\n".join((page.extract_text() or "") for page in reader.pages)
            if text.strip():
                return text
            print(f"[warn] pypdf extracted no text: {pdf_path.name}")
        except Exception as exc:  # malformed/encrypted PDFs
            print(f"[warn] pypdf failed {pdf_path.name}: {exc}")
    try:
        return pdf_path.read_bytes().decode("utf-8", "ignore")
    except OSError as exc:
        print(f"[warn] cannot read {pdf_path}: {exc}")
        return ""


def run_parse(meta_path=META_PATH, limit=None):
    records = json.loads(Path(meta_path).read_text(encoding="utf-8"))
    ensure_dirs()
    selected = records[:limit] if limit else records
    parsed = 0
    for index, record in enumerate(selected, 1):
        source = resolve(record["pdf_path"]) if record.get("pdf_path") else None
        if source is None or not source.exists():
            if source is not None:
                print(f"[parse] {index}/{len(selected)} missing {source.name}")
            continue
        record_id = record.get("id") or f"paper-{index}"
        text = clean_text(extract_text(source))
        if not text:
            record["parse_error"] = "empty text"
            continue
        destination = TXT_DIR / f"{record_id}.txt"
        destination.write_text(text, encoding="utf-8")
        record["text_path"], record["num_chars"] = rel(destination), len(text)
        record.pop("parse_error", None)
        parsed += 1
        print(f"[parse] {index}/{len(selected)} {len(text):,} chars {destination.name}")
    Path(meta_path).write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[parse] {parsed} texts in {TXT_DIR}")
    return parsed


def main():
    parser = argparse.ArgumentParser(description="Extract text from downloaded PDFs")
    parser.add_argument("--meta", default=str(META_PATH))
    parser.add_argument("--limit", type=int, default=None)
    args = parser.parse_args()
    run_parse(args.meta, args.limit)


if __name__ == "__main__":
    main()
