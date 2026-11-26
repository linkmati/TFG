# Legacy & Previous Versions Archive

Archivos archivados el **2026-11-23** durante la limpieza del repositorio TFG. Se conservan para trazabilidad histórica; ninguno es requerido por el pipeline activo ni por los documentos vigentes.

## 1. `handoffs/` — Borradores y handoffs superados

| Archivo | Ruta original | Motivo / reemplazado por |
| :--- | :--- | :--- |
| `HANDOFF_TOPIC_SEARCH.md` | `./HANDOFF_TOPIC_SEARCH.md` | Borrador previo (2026-11-10 19:28, aún incluía PbtA y sin caja SOTS 0.14). Reemplazado por `MEMORY.md` (2026-11-10 22:48). |
| `MEMORY_TOPIC_SEARCH.md` | `./MEMORY_TOPIC_SEARCH.md` | Copia idéntica de `HANDOFF_TOPIC_SEARCH.md` más un anexo con comandos CLI obsoletos (`scraper.bulk`, `scraper.reduce`, etc.). Reemplazado por `MEMORY.md` y `scraper/README.md`. |
| `HANDOFF_SOTS_SIM.md` | `./HANDOFF_SOTS_SIM.md` | Handoff de fase anterior (2026-11-11, motor antiguo y reglas pre-reescritura). Reemplazado por `docs/06_Decisiones_Estudio.md`, `docs/LOG_CAMBIOS_FASE7.md` y `BITACORA.md`. |

## 2. `papers_v1_smoke/` — Artefactos del smoke test inicial (2026-11-05, 3 papers)

Generados con el pipeline TF-IDF v1 sobre 3 artículos de arXiv de prueba (`arxiv-2006.16189`, `arxiv-2207.14140`, `arxiv-2306.04338`) que **no forman parte** del corpus definitivo de 3.000 artículos (`papers/meta.json`). Reemplazados por la cadena SPECTER2 (`papers/specter.npy`, `papers/paper_ids.json`, `papers/umap.*`, `papers/clusters.jsonl`, `papers/tda_report.md`, `papers/top500_gap.md`, `papers/semantic_top500.md`, `papers/qd_check.md`).

- `chunks.jsonl` (original: `papers/chunks.jsonl`)
- `embedder.pkl` (original: `papers/embedder.pkl`)
- `embeddings.npy` (original: `papers/embeddings.npy`)
- `gaps_report.md` (original: `papers/gaps_report.md`)
- `index.json` (original: `papers/index.json`)
- `pdfs/` — 3 PDFs del smoke test (original: `papers/pdfs/`)
- `txt/` — 3 textos extraídos del smoke test (original: `papers/txt/`)

> Nota: `scraper/config.py` recrea `papers/pdfs/` y `papers/txt/` automáticamente si se vuelve a ejecutar `scraper.download` o `scraper.read_parse`.

## 3. `run_2026-11-12_prev/` — Iteraciones previas de la corrida de balance

Iteraciones preliminares de `docs/run_2026-11-12/` antes de eliminar **Eléctrico** del roster (2026-11-13) y de adoptar la economía explícita AP/AS con arma única 30/45/60 y 100 simulaciones por pareja.

| Archivos | Ruta original | Motivo / reemplazado por |
| :--- | :--- | :--- |
| `balance_base_22.{js,csv,md}` | `docs/run_2026-11-12/` | v1: solo Ánima 0, sin Tormenta, incluía Eléctrico, arma de 3 tiers. Reemplazado por `balance_base_1_20_AP_AS.*`. |
| `balance_base_1_20.{js,csv,md}` | `docs/run_2026-11-12/` | v2: 23 clases (incluía Eléctrico), `SIMS_PER_PAIR=1`, sin separación AP/AS. Reemplazado por `balance_base_1_20_AP_AS.*`. |
| `grafica_rc_winrate.{py,png}` | `docs/run_2026-11-12/` | v1: scatter de `RC Max` para 23 clases (pre-eliminación de Eléctrico). Reemplazado por `grafica_rc_pts_winrate.{py,png}` (22 clases, `RC-pt` 1–6). |

## Limpieza adicional (eliminados, no archivados)

- `.DS_Store` (metadato de macOS)
- `docs/run_2026-11-12/__pycache__/` y `scraper/__pycache__/` (cachés de bytecode Python)
