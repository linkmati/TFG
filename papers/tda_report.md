# TDA void report

Generated: 2026-11-06T17:47:53.697424+00:00
Vectors: specter.npy (specter2:allenai/specter2_base) — 3000 papers, dim 768
Corpus sources: crossref=2773, openalex=227
Reduction: umap (UMAP_N=2, neighbours=15)
Clustering: hdbscan (min_cluster_size=15)

## Clusters

- Clusters: 50
- Noise: 854

| cluster | size |
|---|---|
| 0 | 34 |
| 1 | 16 |
| 2 | 21 |
| 3 | 26 |
| 4 | 147 |
| 5 | 27 |
| 6 | 100 |
| 7 | 32 |
| 8 | 24 |
| 9 | 37 |
| 10 | 17 |
| 11 | 34 |
| 12 | 51 |
| 13 | 40 |
| 14 | 15 |
| 15 | 63 |
| 16 | 20 |
| 17 | 48 |
| 18 | 60 |
| 19 | 37 |
| 20 | 41 |
| 21 | 30 |
| 22 | 21 |
| 23 | 26 |
| 24 | 19 |
| 25 | 39 |
| 26 | 41 |
| 27 | 34 |
| 28 | 37 |
| 29 | 35 |
| 30 | 102 |
| 31 | 15 |
| 32 | 19 |
| 33 | 71 |
| 34 | 248 |
| 35 | 22 |
| 36 | 29 |
| 37 | 19 |
| 38 | 20 |
| 39 | 22 |
| 40 | 34 |
| 41 | 28 |
| 42 | 16 |
| 43 | 89 |
| 44 | 17 |
| 45 | 96 |
| 46 | 22 |
| 47 | 39 |
| 48 | 33 |
| 49 | 33 |

## Persistent homology (beta1)

- Points used: 2000 (umap space, subsampled at 2000)
- Finite H1 bars: 344
- Beta1 loops (lifetime > 0.2): **11**

| birth | death | lifetime |
|---|---|---|
| 0.710 | 1.594 | 0.884 |
| 0.668 | 1.196 | 0.528 |
| 0.303 | 0.796 | 0.493 |
| 0.392 | 0.713 | 0.321 |
| 0.259 | 0.541 | 0.282 |
| 0.486 | 0.754 | 0.268 |
| 0.493 | 0.730 | 0.237 |
| 0.208 | 0.442 | 0.234 |
| 1.256 | 1.489 | 0.233 |
| 0.651 | 0.882 | 0.231 |
| 0.361 | 0.576 | 0.214 |

## Voids

Low-density regions far from cluster cores:

| void | x | y | score | nearest cluster | core distance |
|---|---|---|---|---|---|
| 1 | 3.932 | 5.476 | 0.413 | -1 | 0.748 |
| 2 | 7.670 | 8.360 | 0.409 | -1 | 1.069 |
| 3 | 4.511 | 7.177 | 0.396 | -1 | 1.100 |
| 4 | 6.378 | 7.074 | 0.384 | -1 | 1.195 |
| 5 | 8.853 | 9.542 | 0.371 | -1 | 1.174 |

## Void neighbourhood queries

- Void 1: queries=Lanchester tabletop combat (3), tabletop role-playing game balance (3), Monte Carlo TTRPG encounter (1)
  nearest papers: An Experimental Tabletop Platform for Bidirectional Molecular Communication Using Advection–Diffusion Dynamics in Bio-Inspired Nanonetworks; Quantum dynamical Hamiltonian Monte Carlo; Noisy Intermediate-Scale Quantum Applications on a Pathfinder System
- Void 2: queries=Dungeons Dragons combat Markov chain (3), Pathfinder encounter balance XP (2), RPG (1)
  nearest papers: The Housing Market Renewal Pathfinder Programme – A Drop of Keynes in a Neo-Liberal Ocean?; State Liability under EU Law: The Role of the Court of Justice of the European Union as a Legal Pathfinder; Machados, magias e adagas: algumas ferramentas escolhidas pelos jovens no combate à desumanização a partir do RPG (2021)
- Void 3: queries=Lanchester tabletop combat (3), Pathfinder encounter balance XP (3), crossref-recovery (2)
  nearest papers: Collagen networks determine viscoelastic properties of connective tissues yet do not hinder diffusion of the aqueous solvent; Multifrequency Tabletop Magnetic Resonance Elastography for ex-vivo Characterization of Murine Intestinal Tissue Biomechanics; RF-induced Heating Estimation of a Stent in a 3T MRI using Transfer Function Approach with a Tabletop E-field Generator
- Void 4: queries=Pathfinder encounter balance XP (8)
  nearest papers: Problem adaptation therapy for depression in dementia (PATHFINDER); Guidance Through Use: Value as a Pathfinder in e-Health Services Implementation; The Development And Implementation Of A Multi-Factorial Falls Assessment Tool In A Pathfinder Service
- Void 5: queries=Dungeons Dragons combat Markov chain (6), roleplaying game dice mechanics (1), crossref-recovery (1)
  nearest papers: Rival fantasies: Dungeons & Dragons players and their religious critics actually have a lot in common; Defamiliarizing Dungeons & Dragons: Playing Out Western Fantasy in Singapore; Quantifying Religion

## Mapping to GAP-1..6

Strict keyword counts over the top-500 papers (source: `top500_gap.md`). The legacy substring counts were far larger — for example GAP-1 85 vs 4 and GAP-6 115 vs 8 — and should not be used as coverage estimates.

| gap | theme | papers (strict) | total occurrences |
|---|---|---|---|
| GAP-1 | CR audit vs stochastic lethality | 4 | 11 |
| GAP-2 | multi-system mathematical taxonomies | 25 | 33 |
| GAP-3 | Markov/Lanchester attrition and phase transitions | 2 | 3 |
| GAP-4 | Bayesian inverse rule design | 0 | 0 |
| GAP-5 | MAP-Elites meta-breaker mapping | 1 | 1 |
| GAP-6 | policy dependence (RL/MCTS) | 8 | 14 |

The weakest gaps are **GAP-4 (0 papers, 0.0%)** and **GAP-5 (1 paper, 0.2%)**; GAP-3 is a close third (2 papers).

Voids combine low-density 2D regions with H1 loops; gaps with low coverage and nearby void coordinates are the strongest thesis opportunities.
