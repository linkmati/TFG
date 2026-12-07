#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Corpus acotado del RAG local de SOTS.

Solo lee de:
  - design/Core book SOTS (0.14).md
  - design/Classes 0.14.md
  - design/SOTS_*.md
  - BITACORA.md
  - docs/**/*.md

Excluye siempre Core book SOTS (0.13).md y cualquier ruta bajo
simulador/, legacy/, .venv/, papers/, scraper/, etc.

Escribe exclusivamente dentro de tools/rag/indice/:
  - corpus.jsonl  (un chunk JSON por linea)
  - manifest.json (resumen de archivos, chunks y politica)

Uso:
    python tools/rag/corpus.py
    python tools/rag/corpus.py --no-write
    python tools/rag/corpus.py --verbose
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

RAG_DIR = Path(__file__).resolve().parent
ROOT = RAG_DIR.parents[1]
INDEX_DIR = RAG_DIR / "indice"
CORPUS_PATH = INDEX_DIR / "corpus.jsonl"
MANIFEST_PATH = INDEX_DIR / "manifest.json"

# Parametros de troceado: ~500-800 tokens estimados (4 caracteres/token).
MAX_TOKENS = 800
MIN_TOKENS = 500
CHARS_PER_TOKEN = 4
OVERLAP_HEADINGS = 1

DESIGN_ONLY = {"Core book SOTS (0.14).md", "Classes 0.14.md"}
DESIGN_EXCLUDE = {"Core book SOTS (0.13).md"}

# Defensa en profundidad: aunque las raices permitidas ya lo impiden,
# nunca se indexa nada que caiga en estas carpetas.
FORBIDDEN_PARTS = {
    ".git",
    ".venv",
    "venv",
    "__pycache__",
    "node_modules",
    "simulador",
    "legacy",
    "papers",
    "scraper",
}

STOPWORDS = set(
    """
    a al algo algun alguna algunas alguno algunos ante antes como con contra
    cual cuales cuando de del desde donde dos el ella ellas ellos en entre era
    eres es esa esas ese eso esos esta estaba estado estamos estan estar estas
    este esto estos fue fueron ha han hasta hay la las le les lo los mas me mi
    mis mucho muy nada ni no nos o os otra otro para pero poco por porque que
    quien se sea segun ser si sin sobre su sus tambien tan te tiene tienen todo
    todos tu tus un una uno unos unas y ya
    """.split()
)

HEADING_RE = re.compile(r"^(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$")
TOKEN_RE = re.compile(r"[a-z0-9]+")
# Las imagenes inline del corebook son data URIs base64 enormes: ruido puro para
# BM25 y, ademas, Ollama devuelve HTTP 500 al embeberlas. Se sustituyen por una
# marca corta sin tocar el archivo fuente.
DATA_URI_RE = re.compile(
    r"data:[A-Za-z0-9.+-]+/[A-Za-z0-9.+-]+;base64,[A-Za-z0-9+/=]+",
    flags=re.IGNORECASE,
)


def now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def relpath(path: Path) -> str:
    try:
        return path.resolve().relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return path.as_posix()


def normalize(text: str) -> str:
    """Minusculas sin acentos, para BM25 y comparaciones."""
    text = unicodedata.normalize("NFKD", text.lower())
    return "".join(ch for ch in text if not unicodedata.combining(ch))


def tokenize(text: str):
    """Tokens normalizados, sin stopwords espanolas y sin terminos de 1 caracter."""
    return [
        token
        for token in TOKEN_RE.findall(normalize(text))
        if len(token) > 1 and token not in STOPWORDS
    ]


def estimate_tokens(text: str) -> int:
    return max(1, (len(text) + CHARS_PER_TOKEN - 1) // CHARS_PER_TOKEN)


def sanitize_line(line: str) -> str:
    """Sustituye data URIs base64 inline por una marca corta."""
    if "data:" not in line or ";base64," not in line:
        return line
    return DATA_URI_RE.sub("[imagen omitida: data URI base64]", line)


def source_type(rel: str) -> str:
    if rel.startswith("design/"):
        return "design"
    if rel.startswith("docs/"):
        return "docs"
    if rel == "BITACORA.md":
        return "bitacora"
    return "otro"


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", normalize(text)).strip("-").lower()
    return slug or "doc"


def corpus_fingerprint(chunks) -> str:
    digest = hashlib.sha256()
    for chunk in chunks:
        digest.update(str(chunk.get("id", "")).encode("utf-8"))
        digest.update(b"\0")
        digest.update(str(chunk.get("text", "")).encode("utf-8"))
        digest.update(b"\0")
    return digest.hexdigest()


def allowed_files():
    """Devuelve las rutas .md permitidas, ya filtradas y sin duplicados."""
    files = []

    design = ROOT / "design"
    if design.is_dir():
        for path in sorted(design.glob("*.md")):
            if path.name in DESIGN_EXCLUDE:
                continue
            if path.name in DESIGN_ONLY or path.name.startswith("SOTS_"):
                files.append(path)

    bitacora = ROOT / "BITACORA.md"
    if bitacora.is_file():
        files.append(bitacora)

    docs = ROOT / "docs"
    if docs.is_dir():
        files.extend(sorted(docs.rglob("*.md")))

    result = []
    seen = set()
    for path in files:
        if not path.is_file() or path.suffix.lower() != ".md":
            continue
        rel = relpath(path)
        parts = Path(rel).parts
        if any(part in FORBIDDEN_PARTS for part in parts):
            continue
        if rel in seen:
            continue
        seen.add(rel)
        result.append(path)
    return result


def parse_sections(path: Path):
    """Trocea un Markdown por encabezados, respetando bloques de codigo cercados."""
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()

    sections = []
    stack = []  # [(nivel, titulo), ...] para el breadcrumb actual
    current = None
    in_fence = False

    for lineno, line in enumerate(lines, start=1):
        stripped = line.lstrip()
        is_fence = stripped.startswith("```") or stripped.startswith("~~~")
        match = None
        if not in_fence and not is_fence:
            match = HEADING_RE.match(line)

        if match:
            if current is not None:
                current["end_line"] = lineno - 1
                sections.append(current)
            level = len(match.group(1))
            title = match.group(2).strip()
            while stack and stack[-1][0] >= level:
                stack.pop()
            stack.append((level, title))
            current = {
                "heading": " > ".join(item[1] for item in stack),
                "heading_line": line.strip(),
                "level": level,
                "start_line": lineno,
                "lines": [(lineno, line)],
            }
        else:
            if current is None:
                current = {
                    "heading": "(preambulo)",
                    "heading_line": "",
                    "level": 0,
                    "start_line": lineno,
                    "lines": [],
                }
            current["lines"].append((lineno, sanitize_line(line)))

        if is_fence:
            in_fence = not in_fence

    if current is not None:
        current["end_line"] = len(lines)
        sections.append(current)

    cleaned = []
    for section in sections:
        section_lines = section["lines"]
        while section_lines and not section_lines[0][1].strip():
            section_lines.pop(0)
        while section_lines and not section_lines[-1][1].strip():
            section_lines.pop()
        if not section_lines:
            continue
        body = "\n".join(item[1] for item in section_lines).strip()
        if not body:
            continue
        cleaned.append(
            {
                "heading": section["heading"],
                "heading_line": section["heading_line"],
                "level": section["level"],
                "start_line": section_lines[0][0],
                "end_line": section_lines[-1][0],
                "text": body,
                "lines": section_lines,
            }
        )
    return cleaned


def merge_small_sections(sections):
    """Agrupa secciones contiguas pequenas hasta acercarse a MIN_TOKENS."""
    groups = []
    current = []

    for section in sections:
        if not current:
            current = [section]
            continue

        current_tokens = estimate_tokens("\n\n".join(sec["text"] for sec in current))
        combined_tokens = estimate_tokens(
            "\n\n".join(sec["text"] for sec in current + [section])
        )
        if current_tokens < MIN_TOKENS and combined_tokens <= MAX_TOKENS:
            current.append(section)
        else:
            groups.append(current)
            current = [section]

    if current:
        groups.append(current)
    return groups


def merge_group(group):
    return {
        "heading": group[0]["heading"],
        "heading_line": group[0]["heading_line"],
        "level": group[0]["level"],
        "start_line": group[0]["start_line"],
        "end_line": group[-1]["end_line"],
        "text": "\n\n".join(section["text"] for section in group),
        "lines": [pair for section in group for pair in section["lines"]],
        "headings": [section["heading"] for section in group],
        "heading_lines": [
            section["heading_line"] for section in group if section["heading_line"]
        ],
    }


def paragraph_blocks(lines):
    blocks = []
    current = []
    for lineno, line in lines:
        if line.strip():
            current.append((lineno, line))
        elif current:
            blocks.append(current)
            current = []
    if current:
        blocks.append(current)
    return blocks


def hard_split_block(block, max_chars: int):
    """Parte un parrafo mayor que max_chars conservando el numero de linea."""
    pieces = []
    current = []
    size = 0

    for lineno, line in block:
        rest = line
        while len(rest) > max_chars:
            if current:
                pieces.append(current)
                current = []
                size = 0
            pieces.append([(lineno, rest[:max_chars])])
            rest = rest[max_chars:]
        if not rest:
            continue
        if current and size + len(rest) + 1 > max_chars:
            pieces.append(current)
            current = []
            size = 0
        current.append((lineno, rest))
        size += len(rest) + 1

    if current:
        pieces.append(current)
    return pieces


def split_section(section):
    """Parte una seccion/seccion-agrupada demasiado grande por parrafos."""
    if estimate_tokens(section["text"]) <= MAX_TOKENS:
        return [
            {
                "heading": section["heading"],
                "heading_line": section["heading_line"],
                "start_line": section["start_line"],
                "end_line": section["end_line"],
                "headings": section.get("headings", [section["heading"]]),
                "last_heading_line": (
                    section.get("heading_lines") or [section["heading_line"]]
                )[-1],
                "text": section["text"],
            }
        ]

    heading = section["heading_line"]
    max_chars = MAX_TOKENS * CHARS_PER_TOKEN
    body_budget = max(400, max_chars - (len(heading) + 2 if heading else 0))

    pieces = []
    buffer = []
    buffer_chars = 0

    def flush():
        nonlocal buffer, buffer_chars
        if buffer:
            pieces.append(list(buffer))
            buffer = []
            buffer_chars = 0

    for block in paragraph_blocks(section["lines"]):
        for sub_block in hard_split_block(block, body_budget):
            sub_text = "\n".join(line for _, line in sub_block)
            if buffer and buffer_chars + len(sub_text) + 1 > body_budget:
                flush()
            buffer.extend(sub_block)
            buffer_chars += len(sub_text) + 1
    flush()

    result = []
    for piece in pieces:
        body = "\n".join(line for _, line in piece)
        starts_with_heading = bool(heading) and body.lstrip().startswith(heading)
        if heading and not starts_with_heading:
            text = heading + "\n\n" + body
        else:
            text = body
        result.append(
            {
                "heading": section["heading"],
                "heading_line": heading,
                "start_line": piece[0][0],
                "end_line": piece[-1][0],
                "headings": section.get("headings", [section["heading"]]),
                "last_heading_line": (
                    section.get("heading_lines") or [section["heading_line"]]
                )[-1],
                "text": text,
            }
        )
    return result


def build_chunks_for_file(path: Path):
    rel = relpath(path)
    doc_id = slugify(rel)
    sections = parse_sections(path)
    groups = merge_small_sections(sections)

    chunks = []
    previous_heading = ""

    for group in groups:
        merged = merge_group(group)
        for piece in split_section(merged):
            text = piece["text"]
            overlap_heading = previous_heading if chunks else ""
            if overlap_heading and not text.lstrip().startswith(overlap_heading):
                text = overlap_heading + "\n\n" + text

            chunks.append(
                {
                    "id": "%s-%04d" % (doc_id, len(chunks) + 1),
                    "doc_id": doc_id,
                    "path": rel,
                    "source": source_type(rel),
                    "heading": piece["heading"],
                    "start_line": piece["start_line"],
                    "end_line": piece["end_line"],
                    "tokens_est": estimate_tokens(text),
                    "overlap_heading": overlap_heading,
                    "text": text,
                }
            )

            last_heading = piece.get("last_heading_line") or piece["heading_line"]
            if last_heading:
                previous_heading = last_heading

    return chunks


def build_corpus(write: bool = True, verbose: bool = False):
    files = allowed_files()
    all_chunks = []
    per_file = []

    for path in files:
        chunks = build_chunks_for_file(path)
        all_chunks.extend(chunks)
        per_file.append((path, len(chunks)))
        if verbose:
            print("  %-60s %4d chunks" % (relpath(path), len(chunks)))

    manifest = {
        "generado": now_iso(),
        "descripcion": "Corpus RAG local de Sons of the Sky (reglas y documentacion).",
        "politica": {
            "incluye": [
                "design/Core book SOTS (0.14).md",
                "design/Classes 0.14.md",
                "design/SOTS_*.md",
                "BITACORA.md",
                "docs/**/*.md",
            ],
            "excluye": [
                "design/Core book SOTS (0.13).md",
                "simulador/**",
                "legacy/**",
                ".venv/**",
                "papers/**",
                "scraper/**",
                "cualquier .js o .py",
            ],
            "chunking": {
                "max_tokens_estimados": MAX_TOKENS,
                "min_tokens_estimados_objetivo": MIN_TOKENS,
                "caracteres_por_token": CHARS_PER_TOKEN,
                "solapamiento_encabezados": OVERLAP_HEADINGS,
                "unidad": "encabezados markdown; parrafos si una seccion excede el maximo",
            },
        },
        "archivos": [
            {
                "path": relpath(path),
                "tipo": source_type(relpath(path)),
                "bytes": path.stat().st_size,
                "chunks": count,
            }
            for path, count in per_file
        ],
        "totales": {
            "archivos": len(files),
            "chunks": len(all_chunks),
            "tokens_estimados": sum(chunk["tokens_est"] for chunk in all_chunks),
            "caracteres": sum(len(chunk["text"]) for chunk in all_chunks),
            "fingerprint": corpus_fingerprint(all_chunks),
        },
    }

    if write:
        INDEX_DIR.mkdir(parents=True, exist_ok=True)
        tmp_corpus = CORPUS_PATH.with_name(CORPUS_PATH.name + ".tmp")
        with tmp_corpus.open("w", encoding="utf-8", newline="\n") as handle:
            for chunk in all_chunks:
                handle.write(
                    json.dumps(chunk, ensure_ascii=False, separators=(",", ":")) + "\n"
                )
        tmp_corpus.replace(CORPUS_PATH)

        tmp_manifest = MANIFEST_PATH.with_name(MANIFEST_PATH.name + ".tmp")
        tmp_manifest.write_text(
            json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        tmp_manifest.replace(MANIFEST_PATH)

    return files, all_chunks, manifest


def load_chunks():
    """Carga corpus.jsonl; devuelve None si todavia no existe."""
    if not CORPUS_PATH.is_file():
        return None
    chunks = []
    with CORPUS_PATH.open("r", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if line:
                chunks.append(json.loads(line))
    return chunks


def main(argv=None) -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except AttributeError:
        pass

    parser = argparse.ArgumentParser(
        description="Construye el corpus acotado del RAG de SOTS."
    )
    parser.add_argument(
        "--no-write",
        action="store_true",
        help="Calcula y muestra el recuento sin escribir corpus.jsonl ni manifest.json.",
    )
    parser.add_argument(
        "--verbose",
        action="store_true",
        help="Muestra el numero de chunks por archivo.",
    )
    args = parser.parse_args(argv)

    files, chunks, manifest = build_corpus(write=not args.no_write, verbose=args.verbose)

    print("Corpus SOTS (RAG local)")
    print("Directorio raiz: %s" % ROOT)
    print("Archivos permitidos: %d" % len(files))
    if not args.verbose:
        for path, count in zip(files, [item["chunks"] for item in manifest["archivos"]]):
            print("  - %-58s %4d chunks" % (relpath(path), count))
    print("Chunks totales: %d" % len(chunks))
    print("Tokens estimados: %d" % manifest["totales"]["tokens_estimados"])
    print("Fingerprint: %s" % manifest["totales"]["fingerprint"][:16])

    if args.no_write:
        print("Modo --no-write: no se ha escrito ningun archivo.")
    else:
        print("Manifest: %s" % relpath(MANIFEST_PATH))
        print("Chunks:   %s" % relpath(CORPUS_PATH))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
