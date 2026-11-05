"""Score corpus coverage against GAP-1..GAP-6 and write papers/gaps_report.md."""
import argparse, json
from datetime import datetime, timezone
from pathlib import Path
from .config import CHUNKS_PATH, EMBEDDINGS_PATH, GAPS_REPORT, INDEX_PATH, META_PATH, resolve
from .embed import query

GAP_SPECS = {
    "GAP-1": {"name": "Designer labels vs. simulated stochastic lethality",
              "keywords": "challenge rating, monster level, encounter difficulty, win probability, "
                          "win rate, calibration, lethality, simulated combat, brier, ece, "
                          "difficulty prediction".split(", "),
              "embed": "predict monster or encounter difficulty and compare it with simulated win "
                       "probability, lethality and calibration of designer labels",
              "next": ["monster challenge rating calibration simulated win probability",
                       "encounter difficulty prediction Monte Carlo combat"]},
    "GAP-2": {"name": "Multi-system mathematical taxonomy",
              "keywords": "comparative, taxonomy, multi-system, pathfinder, draw steel, nimble, "
                          "lancer, powered by the apocalypse, pbta, blades in the dark, "
                          "system comparison, dice pool".split(", "),
              "embed": "comparative taxonomy of tabletop role-playing game systems and their dice "
                       "probabilities, Pathfinder, Draw Steel, Nimble, PbtA, Blades in the Dark",
              "next": ["comparative dice probability role-playing systems",
                       "tabletop RPG system taxonomy combat resolution"]},
    "GAP-3": {"name": "Coupled-resource attrition and Markov phase transitions",
              "keywords": "markov chain, coupled resource, phase transition, attrition, lanchester, "
                          "relu, absorbing, stochastic process, state transition, two-dimensional, "
                          "armor".split(", "),
              "embed": "coupled health and armor resource Markov chain with absorbing states, "
                       "nonlinear truncation and phase transitions in tabletop combat",
              "next": ["coupled resource Markov chain combat phase transition",
                       "Lanchester attrition stochastic tabletop combat"]},
    "GAP-4": {"name": "Bayesian inverse design of complete rule engines",
              "keywords": "bayesian optimization, inverse design, rule design, tpe, optuna, "
                          "surrogate model, sobol, sensitivity analysis, parameter optimization, "
                          "automated design, design space".split(", "),
              "embed": "Bayesian optimization and inverse design of game rule parameters using "
                       "surrogate models, TPE, Sobol sensitivity and simulation",
              "next": ["Bayesian optimization game rule parameters inverse design",
                       "Sobol sensitivity analysis game balance simulation"]},
    "GAP-5": {"name": "Automated meta-breaker detection in build spaces",
              "keywords": "meta-breaker, metagame, pareto, map-elites, quality-diversity, nsga, "
                          "character build, dominant strategy, degenerate, build optimization, "
                          "illumination".split(", "),
              "embed": "detect dominant or degenerate character builds and map the Pareto front of "
                       "a combinatorial build space with MAP-Elites or quality-diversity",
              "next": ["MAP-Elites character build Pareto front game",
                       "metagame dominant strategy detection quality diversity"]},
    "GAP-6": {"name": "Tactical-policy sensitivity (pi-dependence)",
              "keywords": "mcts, monte carlo tree search, ppo, reinforcement learning, "
                          "tactical policy, policy learning, ai director, dynamic difficulty, "
                          "tactical agent, self-play".split(", "),
              "embed": "reinforcement learning, MCTS or self-play tactical policies and how learned "
                       "behavior changes combat balance and difficulty",
              "next": ["reinforcement learning tactical combat policy game balance",
                       "MCTS self-play tabletop combat agent"]},
}


def _records(meta_path):
    try:
        return json.loads(Path(meta_path).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []


def _text(record):
    text = (record.get("title") or "") + ". " + (record.get("abstract") or "")
    if not record.get("abstract") and record.get("text_path"):
        path = resolve(record["text_path"])
        if path.exists():
            text += " " + path.read_text(encoding="utf-8", errors="ignore")[:6000]
    return text.lower()


def _embedding_scores(text):
    best = {}
    for hit in query(text, k=1_000_000):
        if hit.get("id"):
            best[hit["id"]] = max(best.get(hit["id"], 0.0), max(0.0, hit.get("score", 0.0)))
    return best


def _label(coverage):
    return "ALTA" if coverage >= 0.25 else "MEDIA" if coverage >= 0.10 else "BAJA"


def _escape(text):
    return str(text).replace("|", "\\|").replace("\n", " ")


def build_report(meta_path=None, out=None):
    meta_path, out = Path(meta_path or META_PATH), Path(out or GAPS_REPORT)
    out.parent.mkdir(parents=True, exist_ok=True)
    records = _records(meta_path)
    total = len(records)
    has_embeddings = all(p.exists() for p in (INDEX_PATH, EMBEDDINGS_PATH, CHUNKS_PATH))
    lines = ["# Gap Coverage Report", "",
             f"Generated: {datetime.now(timezone.utc).isoformat()}",
             f"Corpus: **{total} papers** | embeddings: {'yes' if has_embeddings else 'no'} | "
             f"PDFs with text: {sum(1 for r in records if r.get('text_path'))}", ""]
    if not records:
        out.write_text("\n".join(lines + ["No papers yet. Run `python3 -m scraper.search`.", ""]),
                       encoding="utf-8")
        print(f"[gaps] empty corpus -> {out}")
        return out
    summaries = []
    for gap, spec in GAP_SPECS.items():
        texts = {record.get("id"): _text(record) for record in records}
        keywords = {rid: sum(text.count(word.lower()) for word in spec["keywords"])
                    for rid, text in texts.items()}
        embeddings = _embedding_scores(spec["embed"]) if has_embeddings else {}
        max_keywords = max(keywords.values(), default=0) or 1
        ranking = [{"record": record, "keywords": keywords[record.get("id")],
                    "embedding": embeddings.get(record.get("id"), 0.0),
                    "combined": 0.5 * keywords[record.get("id")] / max_keywords
                                + 0.5 * embeddings.get(record.get("id"), 0.0)}
                   for record in records]
        ranking.sort(key=lambda row: (row["combined"], row["embedding"]), reverse=True)
        with_hits = sum(1 for score in keywords.values() if score > 0)
        top = sorted(embeddings.values(), reverse=True)[:5]
        top_embedding = sum(top) / len(top) if top else 0.0
        coverage = 0.5 * with_hits / total + 0.5 * top_embedding
        summaries.append({"gap": gap, "spec": spec, "with_hits": with_hits,
                          "top_embedding": top_embedding, "coverage": coverage,
                          "label": _label(coverage), "ranking": ranking})
    lines += ["## Coverage overview", "",
              "| Gap | Theme | Papers w/ hits | Top-5 embedding | Coverage | Level |",
              "|---|---|---:|---:|---:|---|"]
    for row in summaries:
        lines.append(f"| {row['gap']} | {_escape(row['spec']['name'])} | {row['with_hits']}/{total} "
                     f"| {row['top_embedding']:.3f} | {row['coverage']:.3f} | {row['label']} |")
    least = sorted(summaries, key=lambda row: row["coverage"])
    lines += ["", "## Least-covered gaps", ""]
    for row in least:
        lines.append(f"- **{row['gap']}** ({row['spec']['name']}): coverage "
                     f"{row['coverage']:.3f} [{row['label']}], {row['with_hits']}/{total} with hits.")
    lines += ["", "## Top papers per gap", ""]
    for row in summaries:
        lines += [f"### {row['gap']} - {row['spec']['name']}", ""]
        for position, item in enumerate(row["ranking"][:5], 1):
            record = item["record"]
            lines.append(f"{position}. *{_escape(record.get('title') or 'Untitled')}* "
                         f"({record.get('year') or 'n.d.'}, {record.get('source') or '?'}) - "
                         f"kw={item['keywords']}, emb={item['embedding']:.3f}, "
                         f"combined={item['combined']:.3f}")
        lines.append("")
    lines += ["## Suggested next queries", ""]
    for row in least[:3]:
        lines.append(f"**{row['gap']}**")
        lines += [f"- `{suggestion}`" for suggestion in row["spec"]["next"]]
        lines.append("")
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"[gaps] report ({total} papers) -> {out}")
    return out


def main():
    parser = argparse.ArgumentParser(description="Write GAP-1..6 coverage report")
    parser.add_argument("--meta", default=None)
    parser.add_argument("--out", default=None)
    args = parser.parse_args()
    build_report(args.meta, args.out)


if __name__ == "__main__":
    main()
