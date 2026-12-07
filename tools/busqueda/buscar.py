#!/usr/bin/env python3
"""Buscador diario para Sons of the Sky (SOTS).

Subcomandos:
  indice  Extrae encabezados Markdown y guarda un indice JSON.
  buscar  Busqueda lexica BM25 en memoria sobre secciones delimitadas por encabezados.
  rg      Wrapper de ripgrep (--json) con fallback a grep en Python.

Solo usa la biblioteca estandar de Python 3.10+. ripgrep es opcional.
"""

from __future__ import annotations

import argparse
import datetime as dt
import fnmatch
import json
import math
import re
import shutil
import subprocess
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Iterable, Sequence

# ---------------------------------------------------------------------------
# Rutas y constantes
# ---------------------------------------------------------------------------


def _detectar_raiz() -> Path:
    """Localiza la raiz del repositorio subiendo desde este archivo."""
    actual = Path(__file__).resolve().parent
    for candidato in (actual, *actual.parents):
        if (candidato / "BITACORA.md").is_file() and (candidato / "design").is_dir():
            return candidato
    return Path(__file__).resolve().parents[2]


RAIZ = _detectar_raiz()
DIR_BUSQUEDA = Path(__file__).resolve().parent
RUTA_INDICE = DIR_BUSQUEDA / "indice_encabezados.json"

RE_ENCABEZADO = re.compile(r"^(#{1,4})[ \t]+(.+?)[ \t]*#*[ \t]*$")
RE_CERCA = re.compile(r"^[ \t]*(```|~~~)")
RE_TOKEN = re.compile(r"[a-z0-9]+")

DIRS_IGNORADOS = {
    ".git",
    ".venv",
    "venv",
    "node_modules",
    "__pycache__",
    ".mypy_cache",
    ".pytest_cache",
    ".ruff_cache",
    "dist",
    "build",
    ".idea",
    ".vscode",
}

MAX_BYTES_ARCHIVO = 20 * 1024 * 1024


# ---------------------------------------------------------------------------
# Utilidades generales
# ---------------------------------------------------------------------------


def _configurar_salida() -> None:
    """Fuerza UTF-8 en consolas Windows para no romper tildes ni simbolos."""
    for flujo in (sys.stdout, sys.stderr):
        try:
            flujo.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def normalizar(texto: str) -> str:
    """Minusculas y sin diacriticos: 'Vanguardia' == 'vanguardia'."""
    descompuesto = unicodedata.normalize("NFKD", texto)
    sin_marcas = "".join(c for c in descompuesto if not unicodedata.combining(c))
    return sin_marcas.lower()


def tokenizar(texto: str) -> list[str]:
    return RE_TOKEN.findall(normalizar(texto))


def _ruta_relativa(ruta: Path) -> str:
    try:
        return ruta.resolve().relative_to(RAIZ).as_posix()
    except (OSError, ValueError):
        return ruta.as_posix()


def _leer_lineas(ruta: Path) -> list[str]:
    try:
        return ruta.read_text(encoding="utf-8-sig", errors="replace").splitlines()
    except OSError:
        return []


def _leer_texto_seguro(ruta: Path) -> str | None:
    """Lee un archivo de texto; devuelve None para binarios o errores."""
    try:
        if ruta.stat().st_size > MAX_BYTES_ARCHIVO:
            return None
        datos = ruta.read_bytes()
    except OSError:
        return None
    if b"\x00" in datos[:8192]:
        return None
    return datos.decode("utf-8-sig", errors="replace")


# ---------------------------------------------------------------------------
# Universo de documentos
# ---------------------------------------------------------------------------


def _es_design_incluido(ruta: Path) -> bool:
    """Incluye design/*.md salvo la version 0.13.

    Si el archivo es un 'Core book', solo se acepta la version 0.14.
    """
    nombre = ruta.name.lower()
    if "0.13" in nombre or "0_13" in nombre:
        return False
    if "core book" in nombre:
        return "0.14" in nombre or "0_14" in nombre
    return True


def archivos_documentos() -> list[Path]:
    """Archivos del universo de busqueda, en orden determinista.

    - design/*.md (sin 0.13; Core book solo 0.14)
    - BITACORA.md
    - docs/*.md
    """
    candidatos: list[Path] = []

    design = RAIZ / "design"
    if design.is_dir():
        for ruta in sorted(design.glob("*.md"), key=lambda p: p.as_posix().lower()):
            if ruta.is_file() and _es_design_incluido(ruta):
                candidatos.append(ruta)

    bitacora = RAIZ / "BITACORA.md"
    if bitacora.is_file():
        candidatos.append(bitacora)

    docs = RAIZ / "docs"
    if docs.is_dir():
        for ruta in sorted(docs.glob("*.md"), key=lambda p: p.as_posix().lower()):
            if ruta.is_file():
                candidatos.append(ruta)

    vistos: set[str] = set()
    resultado: list[Path] = []
    for ruta in candidatos:
        clave = str(ruta.resolve()).lower()
        if clave in vistos:
            continue
        vistos.add(clave)
        resultado.append(ruta)
    return resultado


def extraer_encabezados(ruta: Path) -> list[dict[str, object]]:
    """Extrae encabezados ATX (#..####) ignorando bloques de codigo cercados."""
    encabezados: list[dict[str, object]] = []
    en_codigo = False

    for numero, linea in enumerate(_leer_lineas(ruta), start=1):
        if RE_CERCA.match(linea):
            en_codigo = not en_codigo
            continue
        if en_codigo:
            continue

        coincidencia = RE_ENCABEZADO.match(linea)
        if not coincidencia:
            continue

        titulo = coincidencia.group(2).strip()
        if not titulo:
            continue

        encabezados.append(
            {
                "linea": numero,
                "nivel": len(coincidencia.group(1)),
                "encabezado": titulo,
            }
        )
    return encabezados


# ---------------------------------------------------------------------------
# Indice
# ---------------------------------------------------------------------------


def construir_indice() -> dict[str, object]:
    entradas: list[dict[str, object]] = []
    resumen_archivos: list[dict[str, object]] = []

    for ruta in archivos_documentos():
        relativa = _ruta_relativa(ruta)
        encabezados = extraer_encabezados(ruta)
        try:
            tamano = ruta.stat().st_size
        except OSError:
            tamano = 0

        for encabezado in encabezados:
            entradas.append(
                {
                    "archivo": relativa,
                    "linea": encabezado["linea"],
                    "nivel": encabezado["nivel"],
                    "encabezado": encabezado["encabezado"],
                    "ref": f"{relativa}:{encabezado['linea']}",
                }
            )

        resumen_archivos.append(
            {
                "ruta": relativa,
                "bytes": tamano,
                "encabezados": len(encabezados),
            }
        )

    return {
        "version": 1,
        "generado": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
        "raiz": _ruta_relativa(RAIZ),
        "universo": [
            "design/*.md (sin 0.13; Core book solo 0.14)",
            "BITACORA.md",
            "docs/*.md",
        ],
        "total_archivos": len(resumen_archivos),
        "total_encabezados": len(entradas),
        "archivos": resumen_archivos,
        "entradas": entradas,
    }


def guardar_indice(datos: dict[str, object], salida: Path = RUTA_INDICE) -> None:
    salida.parent.mkdir(parents=True, exist_ok=True)
    texto = json.dumps(datos, ensure_ascii=False, indent=2) + "\n"
    salida.write_text(texto, encoding="utf-8", newline="\n")


def cargar_indice() -> dict[str, object] | None:
    if not RUTA_INDICE.is_file():
        return None
    try:
        datos = json.loads(RUTA_INDICE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return None
    if not isinstance(datos, dict):
        return None
    return datos


def cmd_indice(args: argparse.Namespace) -> int:
    datos = construir_indice()

    salida = Path(args.salida)
    if not salida.is_absolute():
        salida = (Path.cwd() / salida).resolve()

    guardar_indice(datos, salida)

    print(
        f"Indice generado: {datos['total_archivos']} archivos, "
        f"{datos['total_encabezados']} encabezados."
    )
    print(f"Guardado en: {_ruta_relativa(salida)}")
    return 0


# ---------------------------------------------------------------------------
# Busqueda BM25 sobre chunks por encabezado
# ---------------------------------------------------------------------------


def construir_chunks(datos: dict[str, object]) -> list[dict[str, object]]:
    """Reconstruye secciones (encabezado + cuerpo) a partir del indice."""
    por_archivo: dict[str, list[dict[str, object]]] = defaultdict(list)
    for entrada in datos.get("entradas", []):  # type: ignore[union-attr]
        if not isinstance(entrada, dict):
            continue
        archivo = entrada.get("archivo")
        linea = entrada.get("linea")
        if isinstance(archivo, str) and isinstance(linea, int):
            por_archivo[archivo].append(entrada)

    chunks: list[dict[str, object]] = []
    for relativa, entradas in por_archivo.items():
        ruta = RAIZ / relativa
        if not ruta.is_file():
            print(f"Aviso: no existe {relativa}; se omite.", file=sys.stderr)
            continue

        lineas = _leer_lineas(ruta)
        if not lineas:
            continue

        por_linea: dict[int, dict[str, object]] = {}
        for entrada in entradas:
            numero = entrada.get("linea")
            if isinstance(numero, int) and 1 <= numero <= len(lineas):
                por_linea[numero] = entrada
        if not por_linea:
            continue

        ordenadas = sorted(por_linea.items())

        # Preambulo: contenido anterior al primer encabezado.
        primera = ordenadas[0][0]
        if primera > 1:
            cuerpo = "\n".join(lineas[: primera - 1]).strip()
            if len(cuerpo) >= 40:
                chunks.append(
                    {
                        "archivo": relativa,
                        "linea": 1,
                        "nivel": 0,
                        "encabezado": "(inicio del documento)",
                        "cuerpo": cuerpo,
                    }
                )

        for indice, (numero, entrada) in enumerate(ordenadas):
            fin = ordenadas[indice + 1][0] - 1 if indice + 1 < len(ordenadas) else len(lineas)
            cuerpo = "\n".join(lineas[numero:fin]).strip()
            chunks.append(
                {
                    "archivo": relativa,
                    "linea": numero,
                    "nivel": entrada.get("nivel", 0),
                    "encabezado": str(entrada.get("encabezado", "")),
                    "cuerpo": cuerpo,
                }
            )
    return chunks


def _preparar_bm25(
    chunks: Sequence[dict[str, object]],
) -> tuple[list[dict[str, object]], Counter[str], float]:
    documentos: list[dict[str, object]] = []
    frecuencia_documental: Counter[str] = Counter()

    for chunk in chunks:
        encabezado = str(chunk.get("encabezado", ""))
        cuerpo = str(chunk.get("cuerpo", ""))
        # El encabezado pesa el doble: describe muy bien la seccion.
        tokens = tokenizar(encabezado) * 2 + tokenizar(cuerpo)
        frecuencias = Counter(tokens)
        documentos.append({"tf": frecuencias, "len": len(tokens)})
        for termino in frecuencias:
            frecuencia_documental[termino] += 1

    if not documentos:
        return [], frecuencia_documental, 1.0

    longitud_media = sum(int(d["len"]) for d in documentos) / len(documentos)
    if longitud_media <= 0:
        longitud_media = 1.0
    return documentos, frecuencia_documental, longitud_media


def buscar_bm25(
    chunks: Sequence[dict[str, object]],
    consulta: str,
    top: int = 10,
    k1: float = 1.5,
    b: float = 0.75,
) -> list[tuple[float, dict[str, object]]]:
    """BM25 lexico puro, en memoria. Sin embeddings ni dependencias."""
    terminos = list(dict.fromkeys(tokenizar(consulta)))
    if not terminos or not chunks:
        return []

    documentos, frecuencia_documental, longitud_media = _preparar_bm25(chunks)
    total = len(documentos)
    if total == 0:
        return []

    puntajes = [0.0] * total
    for termino in terminos:
        df = frecuencia_documental.get(termino, 0)
        if df == 0:
            continue
        idf = math.log(1.0 + (total - df + 0.5) / (df + 0.5))
        for posicion, documento in enumerate(documentos):
            tf = documento["tf"].get(termino, 0)  # type: ignore[union-attr]
            if not tf:
                continue
            longitud = int(documento["len"])
            denominador = tf + k1 * (1.0 - b + b * longitud / longitud_media)
            puntajes[posicion] += idf * (tf * (k1 + 1.0)) / denominador

    ordenados = sorted(
        range(total),
        key=lambda i: (-puntajes[i], str(chunks[i]["archivo"]), int(chunks[i]["linea"])),
    )
    resultados = [(puntajes[i], chunks[i]) for i in ordenados if puntajes[i] > 0.0]
    return resultados[: max(1, top)]


def _fragmento(chunk: dict[str, object], terminos: Sequence[str]) -> str:
    conjunto = set(terminos)
    lineas = str(chunk.get("cuerpo", "")).splitlines()

    for linea in lineas:
        if linea.strip() and conjunto & set(tokenizar(linea)):
            limpia = " ".join(linea.split())
            return limpia[:220] + ("..." if len(limpia) > 220 else "")

    for linea in lineas:
        if linea.strip():
            limpia = " ".join(linea.split())
            return limpia[:220] + ("..." if len(limpia) > 220 else "")
    return ""


def cmd_buscar(args: argparse.Namespace) -> int:
    if args.top < 1:
        print("Error: --top debe ser mayor o igual a 1.", file=sys.stderr)
        return 2

    datos = cargar_indice()
    if datos is None:
        print(
            "No hay indice; generando tools/busqueda/indice_encabezados.json...",
            file=sys.stderr,
        )
        datos = construir_indice()
        try:
            guardar_indice(datos)
        except OSError as error:
            print(f"Aviso: no se pudo guardar el indice: {error}", file=sys.stderr)

    chunks = construir_chunks(datos)
    if not chunks:
        print("No hay secciones indexadas. Ejecuta primero: indice", file=sys.stderr)
        return 1

    resultados = buscar_bm25(chunks, args.consulta, top=args.top)
    terminos = tokenizar(args.consulta)

    if not resultados:
        if args.como_json:
            print(
                json.dumps(
                    {"consulta": args.consulta, "total": 0, "resultados": []},
                    ensure_ascii=False,
                    indent=2,
                )
            )
        else:
            print(f'Sin resultados para "{args.consulta}".')
        return 0

    if args.como_json:
        payload = {
            "consulta": args.consulta,
            "total_secciones": len(chunks),
            "total": len(resultados),
            "resultados": [
                {
                    "puntaje": round(puntaje, 6),
                    "archivo": chunk["archivo"],
                    "linea": chunk["linea"],
                    "nivel": chunk["nivel"],
                    "encabezado": chunk["encabezado"],
                    "fragmento": _fragmento(chunk, terminos),
                }
                for puntaje, chunk in resultados
            ],
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return 0

    print(
        f'Resultados para "{args.consulta}" '
        f"(top {len(resultados)} de {len(chunks)} secciones):"
    )
    for posicion, (puntaje, chunk) in enumerate(resultados, start=1):
        print(
            f"{posicion:>2}. {puntaje:6.2f}  "
            f"{chunk['archivo']}:{chunk['linea']}  # {chunk['encabezado']}"
        )
        fragmento = _fragmento(chunk, terminos)
        if fragmento:
            print(f"    {fragmento}")
    return 0


# ---------------------------------------------------------------------------
# Subcomando rg
# ---------------------------------------------------------------------------


def _iterar_archivos(rutas: Sequence[str]) -> Iterable[Path]:
    vistos: set[str] = set()

    for entrada in rutas:
        ruta = Path(entrada)
        if not ruta.is_absolute():
            ruta = RAIZ / ruta

        if ruta.is_file():
            clave = str(ruta.resolve()).lower()
            if clave not in vistos:
                vistos.add(clave)
                yield ruta
            continue

        if not ruta.is_dir():
            continue

        for actual in sorted(ruta.rglob("*"), key=lambda p: p.as_posix().lower()):
            if not actual.is_file():
                continue
            partes = actual.relative_to(ruta).parts
            if any(parte in DIRS_IGNORADOS for parte in partes[:-1]):
                continue
            clave = str(actual.resolve()).lower()
            if clave in vistos:
                continue
            vistos.add(clave)
            yield actual


def _coincide_globs(ruta: Path, globs: Sequence[str]) -> bool:
    """Aproxima los globs de ripgrep para el fallback Python."""
    if not globs:
        return True

    relativa = _ruta_relativa(ruta)
    nombre = ruta.name
    positivos: list[str] = []

    for glob in globs:
        if glob.startswith("!"):
            patron = glob[1:]
            if fnmatch.fnmatch(relativa, patron) or fnmatch.fnmatch(nombre, patron):
                return False
        else:
            positivos.append(glob)

    if not positivos:
        return True
    return any(
        fnmatch.fnmatch(relativa, patron) or fnmatch.fnmatch(nombre, patron)
        for patron in positivos
    )


def _grep_python(args: argparse.Namespace) -> int:
    """Fallback sin ripgrep: recorre archivos de texto y aplica regex."""
    if args.rutas:
        rutas: Sequence[str] = args.rutas
    else:
        rutas = [_ruta_relativa(ruta) for ruta in archivos_documentos()]

    if not rutas:
        print("Error: no hay rutas que buscar.", file=sys.stderr)
        return 2

    banderas = re.IGNORECASE if args.ignore_case else 0
    patron = re.escape(args.patron) if args.fixed_strings else args.patron
    try:
        expresion = re.compile(patron, banderas)
    except re.error as error:
        print(f"Error: patron regex invalido: {error}", file=sys.stderr)
        return 2

    encontradas = 0
    archivos: set[str] = set()

    for ruta in _iterar_archivos(rutas):
        if not _coincide_globs(ruta, args.glob):
            continue
        texto = _leer_texto_seguro(ruta)
        if texto is None:
            continue

        relativa = _ruta_relativa(ruta)
        for numero, linea in enumerate(texto.splitlines(), start=1):
            coincidencia = expresion.search(linea)
            if coincidencia is None:
                continue
            limpia = linea.strip()
            if len(limpia) > 300:
                limpia = limpia[:297] + "..."
            print(f"{relativa}:{numero}:{coincidencia.start() + 1}: {limpia}")
            encontradas += 1
            archivos.add(relativa)

    if encontradas:
        sys.stdout.flush()
        print(
            f"\n{encontradas} coincidencias en {len(archivos)} archivos.",
            file=sys.stderr,
        )
    else:
        print("Sin coincidencias.", file=sys.stderr)
    return 0


def _rg_disponible() -> str | None:
    return shutil.which("rg")


def cmd_rg(args: argparse.Namespace) -> int:
    ejecutable = _rg_disponible()
    if ejecutable is None:
        print(
            "ripgrep no esta instalado; usando fallback Python (mas lento).",
            file=sys.stderr,
        )
        return _grep_python(args)

    if args.rutas:
        rutas = list(args.rutas)
    else:
        rutas = [_ruta_relativa(ruta) for ruta in archivos_documentos()]

    if not rutas:
        print("Error: no hay rutas que buscar.", file=sys.stderr)
        return 2

    comando = [ejecutable, "--json", "--color", "never"]
    if args.ignore_case:
        comando.append("-i")
    if args.fixed_strings:
        comando.append("-F")
    for glob in args.glob:
        comando.extend(["-g", glob])
    comando.append("--")
    comando.append(args.patron)
    comando.extend(rutas)

    try:
        proceso = subprocess.run(
            comando,
            cwd=RAIZ,
            capture_output=True,
            encoding="utf-8",
            errors="replace",
        )
    except OSError as error:
        print(
            f"Aviso: no se pudo ejecutar ripgrep ({error}); usando fallback Python.",
            file=sys.stderr,
        )
        return _grep_python(args)

    if proceso.returncode == 1:
        print("Sin coincidencias.", file=sys.stderr)
        return 0
    if proceso.returncode != 0:
        if proceso.stderr:
            sys.stderr.write(proceso.stderr)
        return proceso.returncode

    encontradas = 0
    archivos: set[str] = set()

    for linea in proceso.stdout.splitlines():
        try:
            evento = json.loads(linea)
        except json.JSONDecodeError:
            continue
        if evento.get("type") != "match":
            continue

        datos = evento.get("data") or {}
        ruta = (datos.get("path") or {}).get("text")
        numero = datos.get("line_number")
        texto = ((datos.get("lines") or {}).get("text") or "").rstrip("\r\n")
        if ruta is None:
            continue

        print(f"{ruta}:{numero}: {texto}")
        encontradas += 1
        archivos.add(str(ruta))

    if encontradas:
        sys.stdout.flush()
        print(
            f"\n{encontradas} coincidencias en {len(archivos)} archivos.",
            file=sys.stderr,
        )
    else:
        print("Sin coincidencias.", file=sys.stderr)
    return 0


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------


def construir_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="buscar.py",
        description="Buscador diario SOTS: indice de encabezados, BM25 y ripgrep.",
    )
    subparsers = parser.add_subparsers(dest="comando", required=True)

    parser_indice = subparsers.add_parser(
        "indice",
        help="Extrae encabezados de design, BITACORA y docs a un JSON.",
    )
    parser_indice.add_argument(
        "--salida",
        default=str(RUTA_INDICE),
        help="Ruta del JSON de indice (por defecto tools/busqueda/indice_encabezados.json).",
    )
    parser_indice.set_defaults(func=cmd_indice)

    parser_buscar = subparsers.add_parser(
        "buscar",
        help="Busqueda lexica BM25 sobre secciones delimitadas por encabezados.",
    )
    parser_buscar.add_argument("consulta", help="Texto a buscar.")
    parser_buscar.add_argument(
        "--top",
        type=int,
        default=10,
        help="Numero maximo de resultados (por defecto 10).",
    )
    parser_buscar.add_argument(
        "--json",
        action="store_true",
        dest="como_json",
        help="Salida JSON.",
    )
    parser_buscar.set_defaults(func=cmd_buscar)

    parser_rg = subparsers.add_parser(
        "rg",
        help="Busqueda literal/regex con ripgrep --json; fallback Python si falta rg.",
    )
    parser_rg.add_argument("patron", help="Patron regex (o literal con -F).")
    parser_rg.add_argument(
        "rutas",
        nargs="*",
        help="Archivos o directorios. Por defecto: design (sin 0.13), BITACORA.md y docs.",
    )
    parser_rg.add_argument(
        "-i",
        "--ignore-case",
        action="store_true",
        help="Ignorar mayusculas/minusculas.",
    )
    parser_rg.add_argument(
        "-F",
        "--fixed-strings",
        action="store_true",
        help="Tratar el patron como texto literal.",
    )
    parser_rg.add_argument(
        "--glob",
        action="append",
        default=[],
        help="Glob de ripgrep (repetible), por ejemplo --glob '*.md'.",
    )
    parser_rg.set_defaults(func=cmd_rg)

    return parser


def main(argv: Sequence[str] | None = None) -> int:
    _configurar_salida()
    parser = construir_parser()
    args = parser.parse_args(argv)

    try:
        return int(args.func(args))
    except BrokenPipeError:
        try:
            sys.stdout.close()
        except OSError:
            pass
        return 0


if __name__ == "__main__":
    raise SystemExit(main())
