# Top-500 gap analysis

Generated: 2026-11-07T12:18:59+00:00

Source: `papers/meta.json` (3,000 records), sliced to the 500 highest-relevance papers and joined to `papers/clusters.jsonl`, `papers/umap.csv` and `papers/tda_report.md`. No embedding matrix was loaded; the analysis uses metadata, cluster labels and 2-D UMAP coordinates only.

## 1. Relevance slice (top 500)

| statistic | value |
|---|---|
| papers | 500 of 3000 |
| relevance max | 18 |
| relevance min | 6 |
| relevance mean | 7.39 |
| relevance median | 6 |
| distinct years | 12 |
| year range | 2015–2026 |
| papers at the cutoff relevance (6) | 321 (tie-break: year desc, then title) |

### Year histogram

| year | papers | share |
|---|---|---|
| 2015 | 4 | 0.8% |
| 2016 | 3 | 0.6% |
| 2017 | 3 | 0.6% |
| 2018 | 4 | 0.8% |
| 2019 | 3 | 0.6% |
| 2020 | 7 | 1.4% |
| 2021 | 16 | 3.2% |
| 2022 | 9 | 1.8% |
| 2023 | 37 | 7.4% |
| 2024 | 135 | 27.0% |
| 2025 | 130 | 26.0% |
| 2026 | 149 | 29.8% |

### Top 10 by relevance

| # | relevance | year | title |
|---|---|---|---|
| 1 | 18 | 2021 | The Killing Roll: The Prevalence of Violence in Dungeons & Dragons |
| 2 | 17 | 2026 | Application of machine learning to monster level prediction in tabletop RPG game design |
| 3 | 16 | 2026 | The Fidelity Ladder Agentic Monte-Carlo Playtesting for Tabletop-RPG Encounter Calibration An experience report |
| 4 | 15 | 2026 | International Journal of Role-playing Issue 17 -- Table of Contents |
| 5 | 15 | 2025 | The ‘no-rush’ approach: Queering time through slowness in Dungeons & Dragons |
| 6 | 15 | 2025 | Theology, Religion, and Dungeons & Dragons |
| 7 | 15 | 2025 | You walk into a tavern: co-constitutive imagination in dungeons and dragons |
| 8 | 15 | 2024 | Fifty Years of Dungeons & Dragons |
| 9 | 15 | 2024 | In Defense of Imagination: Canadian Youth Culture and the Dungeons & Dragons Panic in Canada, 1980–1995 |
| 10 | 15 | 2024 | International Journal of Role-playing 15 -- Full Issue |

## 2. Cluster and TDA join

- Rows joined to `clusters.jsonl`: **500/500** (id normalisation matches 100%).
- Noise (HDBSCAN cluster `-1`): **166 papers = 33.2%** of the top 500.
- Non-noise clusters represented: **25** of 50 corpus clusters.

### Smallest clusters in the top 500

| cluster | papers in top 500 | share of slice | corpus size | representation (slice share / corpus share) | example paper |
|---|---|---|---|---|---|
| 12 | 1 | 0.2% | 51 | 0.12× | D&D&D&D&D: Imagining Dungeons & Dragons at 150 and Beyond |
| 17 | 1 | 0.2% | 48 | 0.12× | FAEDAH RPGS TABLETOP SEBAGAI ALAT PENGAJARAN DAN PEMBELAJARAN |
| 19 | 1 | 0.2% | 37 | 0.16× | Fitting mechanistic epidemic models to data: a comparison of simple Ma |
| 31 | 1 | 0.2% | 15 | 0.40× | Application of machine learning to monster level prediction in tableto |
| 35 | 1 | 0.2% | 22 | 0.27× | From Tabletop to Augmented Reality: Exploring Navigation Mesh and Wayp |
| 3 | 3 | 0.6% | 26 | 0.69× | THE INFLUENCE OF ROLE-PLAYING GAME ON THE SPEECHDEVELOPMENT OF OLDER P |
| 32 | 3 | 0.6% | 19 | 0.95× | O role-playing game como ferramenta em psicoterapia no atendimento de  |
| 30 | 4 | 0.8% | 102 | 0.24× | How Effective are Tabletop Role-Playing (Serious) Games in Understandi |
| 41 | 4 | 0.8% | 28 | 0.86× | "What Does Your Robot Do?" A Tabletop Role-Playing Game to Support Rob |
| 37 | 6 | 1.2% | 19 | 1.89× | Co-Creativity at the Table: A Qualitative Analysis of Creative Interac |

- Corpus clusters absent from the top 500: **25** (0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 18, 21, 22, 23, 24, 25, 27, 28, 29, 40).

### Proximity to TDA voids (top 500 vs void cores)

| void | centre (x, y) | score | core distance | top-500 papers within core (noise) | nearest top-500 paper (distance) |
|---|---|---|---|---|---|
| 1 | (3.93, 5.48) | 0.413 | 0.75 | 0 (0 noise) | FAEDAH RPGS TABLETOP SEBAGAI ALAT PENGAJARAN DAN PEMBELAJARA (1.47) |
| 2 | (7.67, 8.36) | 0.409 | 1.07 | 11 (3 noise) | STALO VAIDMENŲ ŽAIDIMO „DUNGEONS & DRAGONS“ GALIMYBĖS PSICHO (0.38) |
| 3 | (4.51, 7.18) | 0.396 | 1.10 | 1 (0 noise) | Fitting mechanistic epidemic models to data: a comparison of (1.08) |
| 4 | (6.38, 7.07) | 0.384 | 1.20 | 5 (0 noise) | An agent-based simulation study on the effect of ambulance d (0.95) |
| 5 | (8.85, 9.54) | 0.371 | 1.17 | 61 (15 noise) | Are Dwarves Protestant? American Religion and “Dungeons & Dr (0.43) |

- Beta1 persistence: **11 loops** reported with lifetime > 0.2 (11 rows tabulated in `tda_report.md`); max lifetime **0.884**, median of tabulated lifetimes **0.268**. Persistent loops mark low-density lacunae in the UMAP manifold; the void table localises them in 2-D.

## 3. GAP-1..6 keyword coverage in the top 500

Two counts are shown. **Legacy** reproduces `scraper/gaps.py` exactly (lowercase substring `text.count`, which lets short tokens match inside longer words: `ece` in "reception", `shap` in "shape"). **Strict** adds word boundaries and treats spaces/hyphens as equivalent. Ranking uses strict counts.

| gap | theme | legacy papers | legacy hits | strict papers | strict share | strict hits | top examples (strict) |
|---|---|---|---|---|---|---|---|
| GAP-1 | Designer labels vs. simulated stochastic lethality | 85 | 120 | 4 | 0.8% | 11 | The Fidelity Ladder Agentic Monte-Carlo Playtesting for Tabletop-; Dungeons & Dragons Encounter Analysis with Semi-Random Simulation; Application of machine learning to monster level prediction in ta |
| GAP-2 | Multi-system mathematical taxonomy | 25 | 33 | 25 | 5.0% | 33 | A Queer OS Powered by the Apocalypse: Feminist Platforms and TTRP; Training nurses in an international emergency medical team using ; Application of machine learning to monster level prediction in ta |
| GAP-3 | Coupled-resource attrition and Markov phase transitions | 3 | 4 | 2 | 0.4% | 3 | Fitting mechanistic epidemic models to data: a comparison of simp; Tabletop Role-Playing Games as Drama Therapy in the Wild: Develop |
| GAP-4 | Bayesian inverse design of complete rule engines | 2 | 2 | 0 | 0.0% | 0 | — |
| GAP-5 | Automated meta-breaker detection in build spaces | 1 | 1 | 1 | 0.2% | 1 | HYBRID METHODS FOR STABILIZING THE GENERATION OF STRUCTURED DATA  |
| GAP-6 | Tactical-policy sensitivity (pi-dependence) | 115 | 174 | 8 | 1.6% | 14 | Implementation of a Reinforcement Learning-Based Adaptive NPC in ; Evaluasi Sistem Dynamic Difficulty Adjustment (DDA) pada Game RPG; Artificial Intelligence in Games: Enriching Game Content and Enha |

### Domain vocabulary from `scraper/search.py`

| list | legacy papers | legacy hits | strict papers | strict share | strict hits | top examples (strict) |
|---|---|---|---|---|---|---|
| TTRPG | 494 | 1473 | 493 | 98.6% | 1672 | DESIGNING A TABLETOP ROLE-PLAYING GAME; Role-Playing Game–Based Social Skills Training for Autistic Adult; Toward a Polyvocal Semantic Infrastructure for Tabletop Role-Play |
| MATH | 28 | 46 | 22 | 4.4% | 41 | The Fidelity Ladder Agentic Monte-Carlo Playtesting for Tabletop-; Fitting mechanistic epidemic models to data: a comparison of simp; Roll to Hit: Comparative Mathematical Probability in Tabletop Rol |
| AI | 147 | 242 | 21 | 4.2% | 34 | Application of machine learning to monster level prediction in ta; Interactive Role-Playing Game System Using Dice-Based Mechanics a; Implementation of a Reinforcement Learning-Based Adaptive NPC in  |

## 4. Weakest gaps and a concrete avenue

Ranking by number of top-500 papers with at least one strict keyword hit (then by strict hits):

| rank | gap | theme | papers | total occurrences |
|---|---|---|---|---|
| 1 | GAP-4 | Bayesian inverse design of complete rule engines | 0 | 0 |
| 2 | GAP-5 | Automated meta-breaker detection in build spaces | 1 | 1 |
| 3 | GAP-3 | Coupled-resource attrition and Markov phase transitions | 2 | 3 |
| 4 | GAP-1 | Designer labels vs. simulated stochastic lethality | 4 | 11 |
| 5 | GAP-6 | Tactical-policy sensitivity (pi-dependence) | 8 | 14 |
| 6 | GAP-2 | Multi-system mathematical taxonomy | 25 | 33 |

**Weakest two: GAP-4 (Bayesian inverse design of complete rule engines; 0 papers, 0.0%) and GAP-5 (Automated meta-breaker detection in build spaces; 1 paper, 0.2%).** GAP-3 (Markov/Lanchester) is a close third at 2 papers, which matters because its method is the vehicle for the avenue below. All five TDA voids have nearest cluster `-1`. The gap between legacy and strict columns (for example GAP-1 85→4, GAP-6 115→8) is itself evidence that raw substring counts overstate coverage; even the legacy numbers leave GAP-4 and GAP-5 nearly empty.

### Research avenue: simulation-calibrated inverse design across systems

Tied to **Void 3** (`Lanchester tabletop combat` + `Pathfinder encounter balance XP`; nearest cluster -1, core distance 1.100) — only **1** top-500 paper lies within its core. **Void 4** (`Pathfinder encounter balance XP`; 5 papers within core) is the secondary target, and **Void 2** (`Dungeons Dragons combat Markov chain`; 11 papers, 3 of them noise) supplies the Markov side. The design attacks the two weakest gaps directly: Bayesian optimisation is GAP-4 (0 papers in the slice) and the fitted simulator is the search space for GAP-5 (1 paper).

- **Data**: SOTS stat blocks, the open5e SRD API (5e monsters, spells, encounter budgets) and PF2e creature/encounter data. Normalise to one schema: HP, AC/defence, damage per round, action economy, saves/skills, designer label (CR, monster level, XP budget). Target 2,000-4,000 labelled encounters per system, with the three systems kept separable for the GAP-2 comparison.
- **Method**: (i) model each side as a coupled HP/armour/resource Markov chain with absorbing states and Lanchester-style attrition drift; (ii) estimate win probability and expected attrition by nested Monte Carlo; (iii) fit rule parameters by Bayesian optimisation (TPE with Sobol sensitivity) against the designer label treated as a noisy ordinal target; (iv) sweep the build space around each stat block with NSGA-II/MAP-Elites to surface dominant builds and Pareto fronts.
- **Metric**: Brier score and expected calibration error (ECE) for predicted win probabilities against designer difficulty bins, plus MAE on the ordinal difficulty scale. Report per system and pooled; per-system residuals test GAP-2, policy-conditioned reruns test GAP-6, and the build-front coverage test (hypervolume, flags per unit budget) addresses GAP-5.
- **Expected contribution**: a reproducible, cross-system map from designer labels to simulated stochastic lethality, occupying Void 3/4 and turning GAP-4 and GAP-5 from keyword-level absence into a measured, calibrated baseline with an explicit inverse-design loop.

