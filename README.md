# Mathematical Engineering of Balance in Tabletop Role-Playing Games

**Ingeniería Matemática del Equilibrio en Juegos de Rol de Mesa** — TFG, Grado en
Ingeniería Matemática en Ciencia de Datos, Universidad Europea de Madrid.

This repository contains the working documents and the literature-scraping pipeline for
the thesis *Mathematical Engineering of Balance in Tabletop Role-Playing Games:
Probabilistic Modelling, Stochastic Processes, and Statistical Learning Applied to
Comparative System Analysis and the Calibration of Sons of the Sky (SOTS)*.

## Repository layout

```
.
├── AGENTS.md                   # SOTS corebook sync & lookup rules
├── BITACORA.md                 # Lab notebook for simulator, AZ*, and ML runs
├── MEMORY.md                   # Thesis search & roadmap memory
├── design/                     # SOTS rulebooks, mechanics notes, class sheets & spreadsheet
│   ├── Classes 0.14.md
│   ├── Core book SOTS (0.13).md
│   ├── Core book SOTS (0.14).md
│   ├── SOTS_Combat_Mechanics.md
│   ├── SOTS_Corebook_Index_Summary.md
│   ├── SOTS_System_Memory.md
│   ├── SOTS_Threat_System.md
│   └── Tabla de Diseño SOTS.xlsx
├── docs/                       # Thesis working documents (Spanish) & analysis runs
│   ├── 01_Propuesta_y_Estructura_TFG.md
│   ├── 02_Marco_Comparativo_Sistemas_TTRPG.md
│   ├── 03_Formalizacion_Matematica_SOTS.md
│   ├── 04_Estado_del_Arte_Huecos_y_Alternativas_TFG.md
│   ├── 05_AZstar_Spec_Freeze.md
│   ├── 06_Decisiones_Estudio.md
│   ├── 07_Clases_0_14_10.md
│   ├── 08_Sistema_Puntos_Canonico.md
│   ├── LOG_CAMBIOS_FASE7.md
│   └── run_2026-11-12/
├── simulador/                  # SOTS combat simulator, Carbon v3 engine, AZ*, BO-TPE & ML pilots
│   ├── motor.js, datos.js, habilidades_*.js, ui.js, index.html
│   └── nuevo_sim_carbon/
│       ├── core/               # Runtime engine & mechanics
│       ├── systems/            # System-agnostic interface & SOTS adapters
│       ├── az/                 # Threat (AZ) calibration & tables
│       ├── grupo/              # Party/group combat
│       ├── ml/                 # RL pilots (train_pilotos.py, piloto_runtime.js, pesos/*.json)
│       ├── optim/              # Bayesian optimization (BO-TPE)
│       ├── docs/               # Engine phase notes & balance charts
│       └── auditar_9.js, test_*.js
├── papers/                     # Generated corpus and analysis artifacts
│   ├── meta.json               # Paper metadata
│   ├── pdfs/                   # Downloaded PDFs (ignored by git)
│   ├── txt/                    # Extracted text (ignored by git)
│   ├── specter.npy, umap.npy   # Embeddings (ignored by git)
│   └── umap.png, gaps_bar.png, tda_report.md, top500_gap.md, ...
├── scraper/                    # Literature pipeline (search, download, parse, embed, gaps, analysis)
├── legacy/                     # Archived handoffs, v1 smoke corpus & prior runs
├── requirements.txt
└── .gitignore
```

## Quickstart

The scraper runs as a module from the repository root, so imports and data paths resolve
against the repo root (`papers/`).

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Small end-to-end smoke test (3 papers, one query, arXiv only)
python3 -m scraper.pipeline --limit 3 \
  --max 3 \
  --query "tabletop role-playing game balance machine learning" \
  --sources arxiv
```

A full run uses the default query clusters and sources:

```bash
python3 -m scraper.pipeline --limit 50
```

Individual stages can also be run from the repo root:

```bash
python3 -m scraper.search --limit 5
python3 -m scraper.download --limit 5
python3 -m scraper.read_parse --limit 5
python3 -m scraper.embed --limit 5
python3 -m scraper.gaps
```

Set `TFG_DATA_DIR` to override the output directory (defaults to `papers/` at the repo
root). `OPENALEX_MAILTO` sets the polite-pool contact address for OpenAlex.

## Data sources

- **arXiv** — `https://export.arxiv.org/api/query`
- **OpenAlex** — `https://api.openalex.org/works`
- **Semantic Scholar Graph API** — `https://api.semanticscholar.org/graph/v1/paper/search`

Only open-access PDFs are downloaded. Respect each source's terms of use and rate limits.

## Research gaps tracked by the pipeline

| Gap | Theme |
|---|---|
| GAP-1 | Designer labels vs. simulated stochastic lethality (CR/level calibration) |
| GAP-2 | Multi-system mathematical taxonomy (D&D, Pathfinder, Draw Steel, Nimble, PbtA, Blades in the Dark) |
| GAP-3 | Coupled-resource attrition and Markov phase transitions |
| GAP-4 | Bayesian inverse design of complete rule engines |
| GAP-5 | Automated meta-breaker detection in build spaces |
| GAP-6 | Tactical-policy sensitivity (π-dependence) |

`python3 -m scraper.gaps` scores the corpus against these six gaps and writes
`papers/gaps_report.md`.

## License

License to be determined before public release. Thesis text and documents remain the
author's intellectual property; third-party paper metadata and PDFs retain their original
licenses.
