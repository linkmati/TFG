# Buscador diario SOTS

Herramienta de busqueda local, **sin RAG y sin dependencias externas** (solo
biblioteca estandar de Python 3.10+). Indexa encabezados Markdown y permite
busqueda lexica BM25 en memoria; `rg` es un wrapper de ripgrep con fallback a
grep en Python.

## Uso

```bash
# 1. Generar/actualizar el indice de encabezados
python tools/busqueda/buscar.py indice

# 2. Busqueda BM25 (top 10 por defecto)
python tools/busqueda/buscar.py buscar "Vanguardia RC" --top 10

# 3. Busqueda literal/regex (ripgrep si esta instalado; si no, fallback Python)
python tools/busqueda/buscar.py rg "Vanguardia"
```

Opciones utiles:

```bash
python tools/busqueda/buscar.py buscar "economia de accion" --top 5 --json
python tools/busqueda/buscar.py rg -i "vanguardia" design/"Core book SOTS (0.14).md"
python tools/busqueda/buscar.py rg -F "Vanguardia RC"
python tools/busqueda/buscar.py rg --glob "*.md" "tirada de ataque"
```

## Universo de busqueda

El indice recorre, en este orden:

- `design/*.md` — **excluye cualquier archivo 0.13**; entre los `Core book`
  solo incluye la version **0.14**.
- `BITACORA.md`
- `docs/*.md`

El JSON se guarda en `tools/busqueda/indice_encabezados.json` e incluye, por
cada encabezado `#`..`####`, su archivo, linea, nivel, titulo y referencia
`archivo:linea`. Los encabezados dentro de bloques de codigo cercados se
ignoran.

## Como funciona

- **indice**: detecta encabezados ATX (`#` a `####`) y guarda el indice.
- **buscar**: reconstruye secciones (desde cada encabezado hasta el siguiente),
  tokeniza normalizando tildes y mayusculas, y puntua con BM25 (`k1=1.5`,
  `b=0.75`) sobre el texto en memoria. No usa embeddings ni modelos.
- **rg**: usa `rg --json` si esta disponible; no fuerza `--no-ignore` (respeta
  los archivos de ignore de ripgrep). Si `rg` no existe, recorre los archivos de
  texto con expresiones regulares de Python.

Tras editar los documentos, vuelve a ejecutar `indice` para refrescar el JSON.
`buscar` tambien genera el indice automaticamente si no existe.

## Requisitos

- Python 3.10 o superior.
- `rg` (ripgrep) es **opcional**; solo acelera el subcomando `rg`.

Sin paquetes de terceros: ver `tools/busqueda/requisitos.txt`.
