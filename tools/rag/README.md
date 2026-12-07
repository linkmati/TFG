# RAG local de SOTS (BM25 + bge-m3)

Indice de recuperacion local, acotado a las reglas y documentacion del TFG.
Sin dependencias externas de Python: solo stdlib + `urllib`. No hay que hacer
`pip install`.

## Que indexa

- `design/Core book SOTS (0.14).md`
- `design/Classes 0.14.md`
- `design/SOTS_*.md`
- `BITACORA.md` (raiz)
- `docs/**/*.md` (incluye `docs/run_2026-11-12/` y `docs/logs_combate_15clases.md`)

Nunca indexa:

- `design/Core book SOTS (0.13).md`
- `simulador/`, `legacy/`, `.venv/`, `papers/`, `scraper/`
- codigo `.js`, `.py` ni ningun archivo que no sea `.md` de las raices permitidas

El detalle y la justificacion estan en [ALCANCE.md](ALCANCE.md).

## Estructura

```
tools/rag/
├── corpus.py        # selecciona archivos y trocea por encabezados markdown
├── indexar.py       # BM25 (stdlib) + embeddings via Ollama (opcional)
├── consultar.py     # CLI: BM25 top 20 -> rerank por coseno -> citas
├── README.md
├── ALCANCE.md
├── .gitignore       # ignora indice/ y __pycache__ dentro de tools/rag/
└── indice/          # generado; NO se commitea
    ├── corpus.jsonl
    ├── manifest.json
    ├── bm25.json
    ├── vectores.jsonl
    └── embed_meta.json
```

## Uso rapido

```powershell
# 1. Construir corpus y ver el recuento de chunks
python tools/rag/corpus.py

# 2. Construir BM25 (rapido, sin Ollama)
python tools/rag/indexar.py --no-embeddings

# 3. Construir BM25 + embeddings (si Ollama esta disponible)
python tools/rag/indexar.py

# 4. Consultar
python tools/rag/consultar.py "¿Cómo gana RC Vanguardia?" --top 5

# 5. Forzar solo BM25 (no espera a Ollama)
python tools/rag/consultar.py "¿Cómo gana RC Vanguardia?" --top 5 --bm25-only
```

`corpus.py` sin argumentos escribe `indice/corpus.jsonl` y `indice/manifest.json`.
Con `--no-write` solo calcula y muestra el recuento.

## Embeddings y fallback

- Endpoint: `http://localhost:11434/api/embeddings` (configurable con `OLLAMA_URL`).
- Modelo primario: `bge-m3:latest`.
- Fallback: `nomic-embed-text`.
- Timeout por defecto: **5 segundos** por peticion (`--timeout` para cambiarlo).
- Si Ollama no responde, falta el modelo o tarda demasiado:
  - `indexar.py` deja `bm25.json` listo y avisa.
  - `consultar.py` hace **fallback automatico a BM25-only** con un aviso en pantalla.

Para preparar Ollama:

```powershell
ollama pull bge-m3
ollama pull nomic-embed-text
ollama serve
```

## Como funciona el troceado

1. Se parte cada Markdown por encabezados (`#`, `##`, ...), respetando bloques
   de codigo cercados.
2. Las secciones contiguas pequenas se agrupan hasta acercarse a 500-800 tokens
   estimados (4 caracteres ~ 1 token).
3. Si una seccion supera 800 tokens, se parte por parrafos.
4. Cada chunk conserva `path`, `start_line`, `end_line` y breadcrumb del
   encabezado. El chunk siguiente repite el ultimo encabezado del anterior como
   solapamiento de contexto (1 encabezado).
5. `docs/logs_combate_15clases.md` se trocea por sus encabezados de batalla y,
   si hace falta, por bloques de parrafos, sin perder las lineas originales.
6. Las imagenes inline del corebook (`data:image/...;base64,...`) se sustituyen
   por `[imagen omitida: data URI base64]` solo en el indice. Son ruido para
   BM25 y hacen que Ollama devuelva HTTP 500 al embeberlas.

## Reindexar

Reindexado completo:

```powershell
python tools/rag/indexar.py
```

Solo BM25 (recomendado si no hay Ollama o para iterar rapido):

```powershell
python tools/rag/indexar.py --no-embeddings
```

Reindexado de embeddings con otro timeout:

```powershell
python tools/rag/indexar.py --timeout 10
```

Los artefactos de `tools/rag/indice/` son regenerables y estan ignorados por
git mediante `tools/rag/.gitignore`. No se modifica el `.gitignore` raiz.

## Salida de consultar.py

Cada resultado imprime una cita `archivo:linea`, el rango de lineas, el
encabezado y un fragmento del chunk. En modo hibrido muestra similitud coseno y
puntuacion BM25; en modo BM25-only muestra solo la puntuacion BM25.

## Limites conocidos

- El corpus es documental: no indexa el simulador ni sus resultados.
- La calidad depende de los encabezados markdown del documento fuente.
- BM25 no entiende sinonimos; los embeddings solo rerankean los 20 mejores
  candidatos BM25, no buscan en todo el corpus.
- Si `design/Core book SOTS (0.13).md` cambia de nombre, actualiza
  `DESIGN_EXCLUDE` en `corpus.py`.
