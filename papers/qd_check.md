# QD / MAP-Elites check — arXiv 2511.19626

Date: 2026-11-10. Scope: verify the screenshot claim against local metadata and the live arXiv record; no metadata invented.

## 1. Local corpus (`papers/meta.json`, 3,000 records)

- Exact `2511.19626` hits: **0**. The ID does not exist in the local corpus metadata.
- MAP-Elites / quality-diversity sweep: **11 loose metadata matches**, but **none has the term in the title or abstract** (no matching abstract context). The strings sit outside the content fields, so these are provenance/index-level collisions, not substantive QD papers. Closest game-related item is "Using Reinforcement Learning to Generate Levels of Super Mario Bros. With Quality and Diversity" (IEEE Transactions on Games, 2024; DOI 10.1109/tg.2024.3416472) — game level generation, not TTRPG, and not a verified MAP-Elites method paper from this check.
- Result: the local metadata does **not** contain a TTRPG + MAP-Elites/QD paper.

## 2. Live arXiv fetch

`GET https://arxiv.org/abs/2511.19626` via Python `requests`, timeout 15 s.

- HTTP status: **200**; final URL `https://arxiv.org/abs/2511.19626`.
- Verified title: **Universal Relations with Dynamical Tides**
- Verified authors: **Jayana A. Saes; Abhishek Hegade K. R.; Nicolás Yunes**
- Primary category: **General Relativity and Quantum Cosmology (gr-qc)**
- Abstract topic (verified excerpt): neutron stars, equation of state, quasi-universal relations, static tidal deformability, moment of inertia — astrophysics/GR, not games, not QD, not TTRPG.

The screenshot's claimed QD/RTS metadata is therefore not supported by the live record. No such title/authors are reported here.

## 3. GAP-5 baseline (local reports)

- `papers/top500_gap.md` GAP-5 row: "Automated meta-breaker detection in build spaces" — legacy papers **1**, legacy hits **1**, strict papers **1**, strict share **0.2%**, strict hits **1**; example "HYBRID METHODS FOR STABILIZING THE GENERATION OF STRUCTURED DATA".
- `papers/semantic_top500.md`: GAP-5 keyword papers **1**, semantic papers **1** (0.2%); note states the keyword hit is `pareto` in a generic ML paper and the semantic hit is `metagame` in an RPG narrative paper. **"True MAP-Elites/quality-diversity coverage is 0 in both."**
- The report also says GAP-4/GAP-5 emptiness survives the re-slice and is not a keyword artefact.

## 4. Verdict

**NO — the screenshot does not change GAP-5.** The live record for 2511.19626 is an astrophysics paper (gr-qc), not TTRPG + QD. Even setting the screenshot aside, true TTRPG MAP-Elites/QD coverage in the corpus remains **0** unless a paper is found that combines tabletop/RPG terms with a MAP-Elites or quality-diversity method.

Warning: do **not** cite `2511.19626` in `docs/04*` / `docs/05*` (or elsewhere) as a QD/TTRPG source, and do not reuse the screenshot's claimed title/authors. Cite the verified arXiv record only as astrophysics, or omit it entirely.
