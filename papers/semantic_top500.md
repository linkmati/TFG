# Semantic top-500 slice check (SPECTER2 centroid)

Generated: 2026-11-10T17:30:44+00:00

Complements the keyword top-500 in `papers/top500_gap.md`. Vectors: `papers/specter.npy` (3,000 × 768, `allenai/specter2_base`), L2-normalised. Semantic score = cosine to the L2-normalised corpus centroid. NumPy only (no torch); cost O(3000 × 768) = 2.3M multiply-adds.

Keyword slice = 500 highest `relevance` (tie-break year desc, then title). Reproduction check against `top500_gap.md`: relevance min 6, mean 7.39, 166 noise (33.2%), 25 clusters, strict gaps 4/11, 25/33, 2/3, 0/0, 1/1, 8/14 — exact match.

## 1. Slice overlap

| metric | semantic (centroid) | keyword (relevance) |
|---|---:|---:|
| papers | 500 | 500 |
| HDBSCAN noise | 179 (35.8%) | 166 (33.2%) |
| clusters represented (of 50) | 27 | 25 |
| mean cosine to centroid | 0.9587 | 0.9420 |
| papers within Void 3 core (r = 1.100) | 6 | 1 |
| mean UMAP distance to Void 3 | 4.820 | 5.652 |

- **Intersection: 164/500 (32.8%)**; Jaccard 0.196. Semantic-only 336, keyword-only 336.
- Semantic similarity in the slice: 0.9468–0.9831 (mean 0.9587); corpus mean 0.9216.
- Corpus noise baseline: 854/3000 = 28.5%. Both slices over-select noise (semantic +7.3 pp, keyword +4.7 pp).

The slices are not interchangeable: only one third of the papers are shared. The keyword slice is term-driven and on-target; the centroid slice is the generic centre of the corpus and pulls in central-but-off-domain papers.

## 2. Strict GAP-1..6 counts

Same lists as `scraper/gaps.py` (`GAP_SPECS`) with the word-boundary semantics of `scraper/search.py` (`_term_match`: alphanumeric boundaries, spaces ≡ hyphens). The keyword column reproduces `top500_gap.md` exactly.

| gap | theme | keyword papers | keyword hits | semantic papers | semantic hits | sem. share |
|---|---|---:|---:|---:|---:|---:|
| GAP-1 | CR audit vs stochastic lethality | 4 | 11 | 0 | 0 | 0.0% |
| GAP-2 | multi-system mathematical taxonomies | 25 | 33 | 35 | 52 | 7.0% |
| GAP-3 | Markov/Lanchester attrition and phase transitions | 2 | 3 | 1 | 1 | 0.2% |
| GAP-4 | Bayesian inverse rule design | 0 | 0 | 0 | 0 | 0.0% |
| GAP-5 | MAP-Elites meta-breaker mapping | 1 | 1 | 1 | 5 | 0.2% |
| GAP-6 | policy dependence (RL/MCTS) | 8 | 14 | 2 | 3 | 0.4% |

### Term attribution (why GAP-2 moves)

GAP-2 is dominated by the `pathfinder` term: **5 keyword papers carry it vs 27 semantic papers**. In the semantic slice most are Pathfinder RPG product/ebook listings or unrelated "Pathfinder" programmes (nursing, library deposits, EIC grants), not comparative taxonomy. Removing `pathfinder`, GAP-2 falls to **20 keyword / 8 semantic**. The raw GAP-2 count is therefore a lexical name-collision signal in both slices, and the semantic slice makes it worse rather than better.

- **GAP-4 (Bayesian inverse rule design): 0 papers in both slices.** Its absence is not a lexical artifact of the keyword ranking.
- **GAP-5 (MAP-Elites meta-breaker mapping): 1 paper in each slice, but no real hit** — the keyword hit is `pareto` in a generic ML paper and the semantic hit is `metagame` in an RPG narrative paper. True MAP-Elites/quality-diversity coverage is **0 in both**.
- GAP-1 drops 4 → 0, GAP-3 2 → 1, GAP-6 8 → 2: the little audit/attrition/policy coverage that exists sits in the term-driven slice, not in the corpus centre.

## 3. Void 3 core

Void 3 from `papers/tda_report.md`: centre (4.511, 7.177), nearest cluster −1, core distance 1.100, 2-D UMAP space. Papers inside the core: **50 corpus / 1 keyword / 6 semantic**.

| # | distance | cluster | semantic? | keyword? | title |
|---:|---:|---:|:---:|:---:|---|
| 1 | 0.000 | -1 | — | — | Collagen networks determine viscoelastic properties of connective tissues yet do not hinder diffusion of the … |
| 2 | 0.166 | -1 | — | — | Multifrequency Tabletop Magnetic Resonance Elastography for ex-vivo Characterization of Murine Intestinal Tis… |
| 3 | 0.290 | -1 | — | — | RF-induced Heating Estimation of a Stent in a 3T MRI using Transfer Function Approach with a Tabletop E-field… |
| 4 | 0.377 | -1 | — | — | Non-destructive classification of unlabeled cells: Combining an automated benchtop magnetic resonance scanner… |
| 5 | 0.389 | -1 | yes | — | Kajian Evakuasi dan Sarana Kebakaran Gedung Istora Senayan Berbasis Standar Nasional dan Simulasi Pathfinder |
| 6 | 0.413 | -1 | — | — | AGING AND CELLULAR MAGNETIC PROFILES DOCUMENTATION IN HAIR FOLLICLES CYCLES UTILIZING A NOVEL TABLETOP MAGNET… |
| 7 | 0.470 | -1 | — | — | PATHFINDER: Designing Stimulus for Neuromodulation Through Data-Driven Inverse Estimation of Non-Linear Funct… |
| 8 | 0.538 | -1 | — | — | Uso del sobretubo de rigidez variable Pathfinder® para CPRE en pacientes con anatomía quirúrgicamente alterada |
| 9 | 0.593 | -1 | — | — | PathFinder: A Matlab/Octave package for oscillatory integration |
| 10 | 0.620 | -1 | — | — | Analytical computation for segmentation and classification of lumbar vertebral fractures |

- Nearest semantic-slice paper: **0.389** — Kajian Evakuasi dan Sarana Kebakaran Gedung Istora Senayan Berbasis Standar Nasional dan Simulasi Pathfinder.
- Nearest keyword-slice paper: **1.083** — Fitting mechanistic epidemic models to data: a comparison of simple Markov chain Monte Carlo approaches.
- Of the 6 semantic papers inside the core, 4 are HDBSCAN noise (`cluster = −1`) and the rest belong to cluster(s) 19; all are off-domain (fire evacuation, nursing, grant programmes, library deposits). None is a TTRPG/balance paper.
- The single keyword paper in the core (1.083) is a Markov-chain epidemic-fitting paper: method-adjacent, not game design.

The 10 nearest papers to Void 3 are biomedical/MRI or generic administrative records; the void is not merely a keyword blind spot, it is a low-density region with no on-target occupants in either slice.

## 4. Verdict

**Is the 33.2% keyword noise a lexical artifact? No.** The semantic centroid slice is 35.8% noise — slightly *worse* than the keyword slice (33.2%) — and both are above the corpus baseline (28.5%). HDBSCAN marks sparse/low-density papers as −1; centroid proximity favours generic central papers, which are exactly those sparse points. Noise is structural in the 2-D UMAP clustering, not produced by relevance ranking.

What *is* lexical is **coverage attribution**: the keyword top-500 shares only 32.8% with the semantic top-500; GAP-1/3/6 are concentrated in the keyword slice, while GAP-2 is inflated by `pathfinder` collisions in both (5 vs 27) and collapses to 20/8 without it. The top-500 is a term-selected applied slice, not the semantic core; report the two side by side.

**GAP-4 and GAP-5 survive the re-slice** (0 and 1 paper in the keyword slice, 0 and 1 in the semantic slice, with no true MAP-Elites/QD hit in either). Their emptiness is robust to how the 500 are chosen, so they are legitimate thesis gaps rather than keyword artefacts.

**Anchor: Void 3.** The core remains unoccupied by on-target work under both slices: 1 keyword paper and 6 semantic papers inside r = 1.100, all off-domain; nearest semantic 0.389, nearest keyword 1.083 (a Markov/epidemic model supplying GAP-3 method but not the TTRPG application). The thesis contribution — simulation-calibrated inverse design (GAP-4) plus MAP-Elites/quality-diversity build mapping (GAP-5) over a coupled HP/Guard/action Markov model — lands in this void. Cite this file as the OE1 robustness check and use Void 3 as the H4 anchor.

Caveat: corpus-centroid proximity is a coarse semantic selector; a domain-query centroid would be sharper. The noise conclusion is conservative because the centroid slice is the most generous possible "semantic" baseline.
