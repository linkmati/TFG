# TFG + SOTS — New Computer Handoff

**Date:** 2026-11-27  
**Repo root:** `TFG/` (previously split between `ProyectosLearn/TFG` and `Obsidian/sots-dev`; now unified in one folder and one git repository)  
**Remote:** `https://github.com/linkmati/TFG.git` (private, branch `main`, includes merged history from `sots-dev/main`)

---

## 1. Clone on the New Computer

Everything tracked in `TFG/` is pushed to `origin` (`main`), including `simulador/nuevo_sim_carbon/ml/optimizar_anima.js` (RC archetype rotation + `animaInv: "ml"`), `simulador/nuevo_sim_carbon/ml/estudio_pareado.js` (CRN paired study), and `HANDOFF.md`.

```bash
git clone https://github.com/linkmati/TFG.git
cd TFG
```

**Gitignored artifacts on the old machine** (not included in `git clone`; regenerate if needed):
- `papers/specter.npy` (8.8 MB) and `papers/umap.npy` (24 KB) — regenerable via `scraper/embed_specter.py` + `scraper/analysis.py`.
- `legacy/papers_v1_smoke/embeddings.npy` (237 KB).
- `papers/pdfs/` and `papers/txt/` were not on disk (re-downloadable via `scraper/pipeline.py`).
- No `.env` or `.venv/` existed.

---

## 2. Folder Layout

```text
TFG/
├── AGENTS.md                   # SOTS Google Docs read-only sync rules (also .agents/AGENTS.md)
├── BITACORA.md                 # Lab notebook (simulator v3, AZ*, ML pilots; note: older entries mention old sots-dev path)
├── MEMORY.md                   # Mirror of TFG roadmap Google Doc
├── HANDOFF.md                  # This handoff
├── design/                     # SOTS rules, classes, combat mechanics, threat system, design spreadsheet
│   ├── Classes 0.14.md
│   ├── Core book SOTS (0.13).md
│   ├── Core book SOTS (0.14).md
│   ├── SOTS_Combat_Mechanics.md
│   ├── SOTS_Corebook_Index_Summary.md
│   ├── SOTS_System_Memory.md
│   ├── SOTS_Threat_System.md
│   └── Tabla de Diseño SOTS.xlsx
├── docs/                       # Spanish thesis chapters (01–08), LOG_CAMBIOS_FASE7.md, run_2026-11-12/
├── simulador/                  # Legacy engine + Carbon v3 engine
│   └── nuevo_sim_carbon/
│       ├── core/               # Runtime engine & mechanics (motor_runtime.js, rt_carbon.js, ...)
│       ├── systems/            # System-agnostic TTRPG interface + SOTS adapters/kits
│       ├── az/                 # Threat (AZ) tables & calibration
│       ├── grupo/              # Group combat
│       ├── ml/                 # RL pilots (train_pilotos.py, piloto_runtime.js, pesos/*.json, anima_builds.json)
│       ├── optim/              # BO-TPE (bo_tpe_50.py, eval_worker.js, resultado_bo50.json)
│       ├── docs/               # Engine refactor notes (fase 0–7) & balance charts
│       └── auditar_9.js, test_*.js
├── scraper/                    # Literature scraping, embeddings (SPECTER2), UMAP/HDBSCAN/TDA, gap scoring
├── papers/                     # Corpus metadata, clusters, UMAP/TDA reports & plots
└── legacy/                     # Archived handoffs, v1 smoke corpus, prior 2026-11-12 run
```

---

## 3. New Computer Environment Setup

### Prerequisites
- **Node.js `v24+`** (tested on `v24.13.1`): zero npm dependencies (`package.json` / `node_modules` not needed; simulator uses pure Node built-ins).
- **Python `3.13+`** (tested on `3.13.7`) + `pip`.
- **Git** (optional: `gh` CLI if pushing to GitHub).

### Python Virtual Environment Setup
From the `TFG/` repo root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip

# Core simulator/ML/BO/plots + basic scraper deps
pip install -r requirements.txt matplotlib scipy optuna torch

# Full literature scraper / SPECTER2 / UMAP / TDA pipeline (if re-running scraper/)
pip install -r scraper/requirements.txt matplotlib scipy optuna
```

> **Note:** Root `requirements.txt` only covers basic scraper deps (`requests`, `feedparser`, `pypdf`, `scikit-learn`, `numpy`, `tqdm`). `torch` is needed by `ml/train_pilotos.py`; `scipy` + `optuna` by `optim/bo_tpe_50.py` (`--sampler optuna` or Parzen fallback); `matplotlib` by `graficas_balance.py` and `docs/run_2026-11-12/grafica_rc_pts_winrate.py`.

---

## 4. Verification Commands (Run After Setup)

Run from `TFG/`:

```bash
# 1. All simulator & ML unit/contract/benchmark tests
for t in simulador/nuevo_sim_carbon/test_*.js simulador/nuevo_sim_carbon/ml/test_pilotos_ml.js; do
  echo "=== $t ==="
  node "$t"
done

# 2. Auditor (reads design/Classes 0.14.md via relative path; updates reporte_auditoria_9.json)
node simulador/nuevo_sim_carbon/auditar_9.js
```

Expected baseline as of `2026-11-27`:
- `test_az.js`: 36 ok
- `test_carbon.js`: 215 assertions ok
- `test_nuevos_fixes.js`: 146 ok
- `test_rt_carbon.js`: 8 ok, 163/163 contracts
- `test_sots_system.js`: 18 ok
- `test_spec_usuario.js`: 55 ok
- `test_system_rules.js`: 15 ok
- `test_transcripts.js`: 11 ok
- `test_ttrpg_metricas.js`: 40 ok
- `ml/test_pilotos_ml.js`: 71 ok (ML 97.2% vs Heur 88.4%)
- `auditar_9.js`: Baseline 7.41/10 vs Carbon 9.68/10, 0 validation errors

---

## 5. Current Project State & Next Tasks

1. **In-progress ML / Ánima RC archetype study:**
   - `simulador/nuevo_sim_carbon/ml/optimizar_anima.js` and `estudio_pareado.js` are ready to run/commit (10 classes × 6 formats × Ánima {1,5,9} × 3 RC archetypes with CRN).
2. **ML v3 pilot retraining (from `BITACORA.md` 2026-11-26):**
   - Pipeline v3 (`OBS_DIM=56`, BC warm-start + PPO + GAE + 96×96 MLP, 4v4 mixed) was applied to Futurista, Tormenta, Cronomante; **7 remaining classes** in `ml/train_pilotos.py` can be retrained with v3 if desired.
3. **Google Docs & Obsidian notes:**
   - **Rule in `AGENTS.md`:** The SOTS Google Doc (`196qhAM0s8gmpKuQBylpfHiZ20ARZVh5sOBsXP2wiPpQ`, `account="personal"`, owner `germangl2002@gmail.com`) is **strictly read-only** and currently still points to 0.13 — treat `design/Core book SOTS (0.14).md` and `design/Classes 0.14.md` as authoritative until the 0.14 doc ID is updated.
   - If you use Google Workspace MCP on the new machine, re-authenticate the `personal` account.
   - Other Obsidian campaign/worldbuilding vaults (`SOTS`, `SOTS1994`, `DarkWorld`, `Shivath`, `Matias`) were intentionally left outside `TFG/`.
