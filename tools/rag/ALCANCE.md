# Alcance del RAG de SOTS

Este indice responde preguntas sobre **reglas y documentacion** de Sons of the
Sky. No es un indice del simulador, del codigo ni de materiales externos.

## 1. Corpus permitido (allowlist)

Solo se leen archivos `.md` de estas ubicaciones:

| Origen | Regla exacta |
| --- | --- |
| `design/` | `Core book SOTS (0.14).md`, `Classes 0.14.md` y `SOTS_*.md` |
| raiz | `BITACORA.md` |
| `docs/` | todos los `*.md`, incluidos subdirectorios como `docs/run_2026-11-12/` |

La seleccion esta implementada en `allowed_files()` de `corpus.py`. No se hace
un barrido indiscriminado del repositorio.

## 2. Exclusion de Core book 0.13

`design/Core book SOTS (0.13).md` se excluye por nombre, de forma explicita:

```python
DESIGN_EXCLUDE = {"Core book SOTS (0.13).md"}
...
if path.name in DESIGN_EXCLUDE:
    continue
if path.name in DESIGN_ONLY or path.name.startswith("SOTS_"):
    files.append(path)
```

La 0.14 se incluye por estar en `DESIGN_ONLY`. Si en el futuro aparece otra
version antigua, debe anadirse a `DESIGN_EXCLUDE` o dejar de coincidir con la
allowlist.

## 3. Exclusiones duras

Aunque una carpeta contuviera `.md`, nunca se indexa si su ruta incluye:

```
simulador/  legacy/  .venv/  venv/  papers/  scraper/
.git/       node_modules/  __pycache__/
```

Ademas:

- Solo se aceptan archivos con extension `.md`.
- El codigo `.js`, `.py`, `.json`, `.csv`, etc. queda fuera por completo.
- El simulador (`simulador/`, incluidos sus `docs/` internos) queda fuera.
- `papers/`, `scraper/`, `legacy/` y entornos virtuales quedan fuera.

## 4. Troceado

- Unidad principal: encabezados markdown (`#` ... `######`).
- Se respetan bloques de codigo cercados para no confundir `# comentario` con
  un encabezado.
- Objetivo: 500-800 tokens estimados por chunk (4 caracteres ~ 1 token).
- Se agrupan secciones contiguas pequenas; las secciones grandes se parten por
  parrafos.
- Solapamiento: el chunk siguiente repite el ultimo encabezado del chunk
  anterior (1 encabezado) como contexto.
- Cada chunk guarda `path`, `start_line`, `end_line`, encabezado y texto. Eso
  permite citar `archivo:linea` en la respuesta.
- Las imagenes inline del corebook (`data:image/...;base64,...`) se sustituyen
  por una marca corta en el indice. No son reglas, inflan el corpus y bge-m3
  devuelve HTTP 500 con ellas.

`docs/logs_combate_15clases.md` es el caso especial: al ser un documento muy
largo con encabezados por batalla, se trocea por esos encabezados y, dentro de
cada batalla, por bloques de parrafos si supera el maximo. No se pierde la
referencia de linea.

## 5. Que NO responde

- No consulta el estado actual de una simulacion ni ejecuta el motor.
- No lee `simulador/`, aunque alli haya documentacion tecnica.
- No usa internet, Google Docs ni la API de Ollama para generar texto: solo
  embeddings locales.
- No indexa conversaciones, handoffs antiguos de `legacy/` ni papers.

## 6. Escrituras

El unico destino de escritura es:

```
tools/rag/indice/
```

Se generan `corpus.jsonl`, `manifest.json`, `bm25.json`, `vectores.jsonl` y
`embed_meta.json`. `tools/rag/.gitignore` ignora esa carpeta para no commitear
vectores grandes. No se modifica ningun archivo existente del repositorio.

## 7. Fallback

- Si Ollama no esta disponible o supera el timeout (5 s por defecto), la
  consulta funciona igualmente con BM25 y avisa del fallback.
- Si el indice de vectores falta o no coincide con el corpus (huella SHA-256),
  se ignora y se usa BM25-only.
- `--bm25-only` evita cualquier llamada a Ollama.

## 8. Reindexado

```powershell
python tools/rag/corpus.py
python tools/rag/indexar.py --no-embeddings   # BM25 solamente
python tools/rag/indexar.py                   # BM25 + embeddings si Ollama responde
```

Repetir estos comandos tras modificar el corebook, `Classes 0.14.md`, la
bitacora o cualquier `.md` de `docs/`.
