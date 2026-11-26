"""UMAP + HDBSCAN + persistent homology (beta1 voids) over paper embeddings."""
import argparse, csv, json
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
import numpy as np
from .config import (CHUNKS_PATH, CLUSTERS_PATH, EMBEDDINGS_PATH, HDBSCAN_MIN, META_PATH,
                     PAPER_IDS_PATH, SPECTER_PATH, TDA_MAXDIM, TDA_REPORT, UMAP_CSV_PATH,
                     UMAP_N, UMAP_N_NEIGHBORS, UMAP_PATH, ensure_dirs, paper_id)

GAP_NAMES = {
    "GAP-1": "CR audit vs stochastic lethality",
    "GAP-2": "multi-system mathematical taxonomies",
    "GAP-3": "Markov/Lanchester attrition and phase transitions",
    "GAP-4": "Bayesian inverse rule design",
    "GAP-5": "MAP-Elites meta-breaker mapping",
    "GAP-6": "policy dependence (RL/MCTS)",
}
GAP_KEYWORDS = {
    "GAP-1": ("challenge rating", "monster level", "threat rating", "encounter difficulty"),
    "GAP-2": ("multi-system", "taxonomy", "comparative", "system comparison", "d20"),
    "GAP-3": ("markov", "lanchester", "attrition", "phase transition", "stochastic process"),
    "GAP-4": ("bayesian optimization", "inverse design", "sobol", "sensitivity", "rule design"),
    "GAP-5": ("map-elites", "quality diversity", "meta", "pareto", "nsga"),
    "GAP-6": ("reinforcement learning", "mcts", "monte carlo tree search", "policy",
              "dynamic difficulty"),
}


def _normalize(matrix):
    matrix = np.asarray(matrix, dtype="float32")
    norms = np.linalg.norm(matrix, axis=1, keepdims=True)
    norms[norms == 0] = 1.0
    return matrix / norms


def _chunk_vectors():
    """Mean-pool chunk embeddings into one vector per paper id."""
    vectors = np.load(EMBEDDINGS_PATH)
    chunks = [json.loads(line) for line in
              CHUNKS_PATH.read_text(encoding="utf-8").splitlines() if line.strip()]
    sums, counts, order = {}, {}, []
    for chunk, vector in zip(chunks, vectors):
        key = chunk.get("id")
        if key not in sums:
            sums[key], counts[key] = np.zeros_like(vector), 0
            order.append(key)
        sums[key] += vector
        counts[key] += 1
    matrix = np.vstack([sums[key] / counts[key] for key in order])
    return _normalize(matrix), order, "embeddings.npy (chunk mean)"


def load_vectors():
    """Prefer paper-level SPECTER vectors; fall back to chunk embeddings."""
    if SPECTER_PATH.exists() and PAPER_IDS_PATH.exists():
        vectors = np.load(SPECTER_PATH)
        payload = json.loads(PAPER_IDS_PATH.read_text(encoding="utf-8"))
        ids = payload.get("paper_ids") or payload.get("ids") or []
        if len(ids) == len(vectors):
            return vectors, ids, f"specter.npy ({payload.get('model', 'unknown')})"
    if EMBEDDINGS_PATH.exists() and CHUNKS_PATH.exists():
        return _chunk_vectors()
    raise FileNotFoundError("no specter.npy or embeddings.npy/chunks.jsonl found")


def reduce_2d(vectors):
    """UMAP 2D when available, deterministic PCA otherwise."""
    try:
        import umap
        reducer = umap.UMAP(n_components=UMAP_N, min_dist=0.1,
                            n_neighbors=min(UMAP_N_NEIGHBORS, max(2, len(vectors) - 1)),
                            metric="cosine", random_state=42)
        return np.asarray(reducer.fit_transform(vectors), dtype="float32"), "umap"
    except Exception as exc:
        print(f"[analysis] UMAP unavailable ({type(exc).__name__}: {exc}); using PCA")
        from sklearn.decomposition import PCA
        components = min(2, vectors.shape[0], vectors.shape[1])
        return PCA(n_components=components, random_state=42).fit_transform(vectors), "pca"


def cluster_points(coords):
    """HDBSCAN clusters with a DBSCAN fallback; returns labels and probabilities."""
    size = min(HDBSCAN_MIN, max(2, len(coords) // 2))
    samples = min(5, max(1, len(coords) // 4))
    try:
        import hdbscan
        model = hdbscan.HDBSCAN(min_cluster_size=size, min_samples=samples).fit(coords)
        return model.labels_, model.probabilities_, "hdbscan"
    except Exception as exc:
        print(f"[analysis] HDBSCAN unavailable ({type(exc).__name__}: {exc}); using DBSCAN")
        from sklearn.cluster import DBSCAN
        labels = DBSCAN(eps=0.35, min_samples=samples).fit_predict(coords)
        probs = np.where(labels >= 0, 1.0, 0.0)
        return labels, probs, "dbscan"


def topology_points(vectors, coords, reducer, max_points):
    """Points fed to ripser: UMAP 2D, or PCA-50 when UMAP is missing; subsampled."""
    if reducer == "pca":
        from sklearn.decomposition import PCA
        components = min(50, vectors.shape[0], vectors.shape[1])
        points = PCA(n_components=components, random_state=42).fit_transform(vectors)
    else:
        points = np.asarray(coords, dtype="float32")
    if len(points) > max_points:
        rng = np.random.default_rng(42)
        points = points[rng.choice(len(points), max_points, replace=False)]
    return np.asarray(points, dtype="float32")


def beta1_loops(points, threshold=0.2):
    """Count significant H1 bars (lifetime > threshold) with ripser."""
    try:
        from ripser import ripser
    except Exception as exc:
        print(f"[analysis] ripser unavailable ({type(exc).__name__}: {exc})")
        return None
    try:
        diagrams = ripser(points, maxdim=TDA_MAXDIM)["dgms"]
    except Exception as exc:
        print(f"[analysis] ripser failed ({type(exc).__name__}: {exc})")
        return None
    if len(diagrams) <= 1:
        return {"total": 0, "significant": 0, "bars": [], "points": len(points),
                "threshold": threshold}
    h1 = np.asarray(diagrams[1])
    finite = h1[np.isfinite(h1[:, 1])] if len(h1) else np.empty((0, 2))
    lifetimes = finite[:, 1] - finite[:, 0] if len(finite) else np.empty(0)
    significant = finite[lifetimes > threshold] if len(finite) else np.empty((0, 2))
    bars = sorted(({"birth": float(b), "death": float(d),
                    "lifetime": float(d - b)} for b, d in significant),
                  key=lambda bar: bar["lifetime"], reverse=True)
    return {"total": int(len(finite)), "significant": int(len(significant)),
            "bars": bars[:10], "points": len(points), "threshold": threshold}


def detect_voids(coords, labels, max_voids=5):
    """Low-density points far from cluster cores (plus H1 loop scales in report)."""
    from sklearn.neighbors import NearestNeighbors
    if len(coords) < 4:
        return []
    k = min(10, len(coords) - 1)
    distances, _ = NearestNeighbors(n_neighbors=k).fit(coords).kneighbors(coords)
    density = distances[:, 1:].mean(axis=1)
    baseline = float(np.median(density)) or 1.0
    cores = [coords[labels == label].mean(axis=0)
             for label in sorted(set(labels.tolist())) if label >= 0]
    span = max(float(np.ptp(coords[:, 0])), float(np.ptp(coords[:, 1])), 1e-6)
    scored = []
    for index, point in enumerate(coords):
        core_distance = min((float(np.linalg.norm(point - core)) for core in cores), default=0.0)
        sparse = float(density[index]) / baseline
        score = sparse * (core_distance / span)
        if labels[index] == -1 or core_distance > span * 0.25:
            scored.append((score, index, core_distance, sparse))
    scored.sort(reverse=True)
    voids, chosen = [], []
    for score, index, core_distance, sparse in scored:
        point = coords[index]
        if any(np.linalg.norm(point - other) < span * 0.08 for other in chosen):
            continue
        chosen.append(point)
        voids.append({"x": float(point[0]), "y": float(point[1]), "score": float(score),
                      "cluster": int(labels[index]), "core_distance": core_distance,
                      "sparsity": sparse, "point_index": int(index)})
        if len(voids) >= max_voids:
            break
    return voids


def gap_coverage(records):
    """Keyword coverage of the six TFG gaps."""
    coverage = {}
    for gap, terms in GAP_KEYWORDS.items():
        matches = []
        for record in records:
            text = f"{record.get('title') or ''} {record.get('abstract') or ''}".lower()
            if any(term in text for term in terms):
                matches.append(record.get("title") or "(untitled)")
        coverage[gap] = {"hits": len(matches), "examples": matches[:3]}
    return coverage


def _void_context(void, coords, ids, records, k=8):
    """Nearest papers and their harvest queries for one void coordinate."""
    point = np.array([void["x"], void["y"]], dtype="float32")
    order = np.argsort(np.linalg.norm(coords - point, axis=1))[:k]
    papers = [records.get(ids[int(index)], {}) for index in order]
    queries = Counter(paper.get("query_source") or "unknown" for paper in papers)
    return [{"title": paper.get("title") or "(untitled)",
             "query": paper.get("query_source") or "unknown"} for paper in papers], queries


def write_placeholder(reason):
    ensure_dirs()
    TDA_REPORT.write_text(
        "# TDA void report\n\n"
        f"Generated: {datetime.now(timezone.utc).isoformat()}\n\n"
        f"Placeholder: {reason}\n\n"
        "Run `python -m scraper.search --bulk` and `python -m scraper.embed_specter` "
        "before `python -m scraper.analysis`.\n",
        encoding="utf-8")
    print(f"[analysis] placeholder report -> {TDA_REPORT}")


def run_analysis(meta_path=None, max_points=2000, loop_threshold=0.2):
    ensure_dirs()
    try:
        vectors, ids, source = load_vectors()
    except Exception as exc:
        write_placeholder(f"no usable vectors ({exc})")
        return
    if len(vectors) < 4:
        write_placeholder(f"only {len(vectors)} vectors; need at least 4")
        return
    coords, reducer = reduce_2d(vectors)
    np.save(UMAP_PATH, coords)
    with UMAP_CSV_PATH.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["paper_id", "x", "y"])
        writer.writerows((paper, float(point[0]), float(point[1]))
                         for paper, point in zip(ids, coords))
    labels, probs, clusterer = cluster_points(coords)
    with CLUSTERS_PATH.open("w", encoding="utf-8") as handle:
        for paper, label, prob in zip(ids, labels, probs):
            handle.write(json.dumps({"paper_id": paper, "cluster": int(label),
                                     "prob": float(prob)}) + "\n")
    points = topology_points(vectors, coords, reducer, max_points)
    loops = beta1_loops(points, loop_threshold)
    voids = detect_voids(coords, labels)
    records = {}
    try:
        meta = json.loads(Path(meta_path or META_PATH).read_text(encoding="utf-8"))
        for record in meta:
            records[record.get("id") or paper_id(record)] = record
    except (OSError, ValueError):
        pass
    coverage = gap_coverage(list(records.values()))
    sources = Counter(record.get("source") or "unknown" for record in records.values())
    sizes = Counter(int(label) for label in labels)
    contexts = []
    for number, void in enumerate(voids, 1):
        papers, queries = _void_context(void, coords, ids, records)
        contexts.append({"void": number, "papers": papers, "queries": queries.most_common(3)})

    lines = ["# TDA void report", "",
             f"Generated: {datetime.now(timezone.utc).isoformat()}",
             f"Vectors: {source} — {len(vectors)} papers, dim {vectors.shape[1]}",
             f"Corpus sources: {', '.join(f'{key}={value}' for key, value in sources.most_common())}",
             f"Reduction: {reducer} (UMAP_N={UMAP_N}, neighbours={UMAP_N_NEIGHBORS})",
             f"Clustering: {clusterer} (min_cluster_size={min(HDBSCAN_MIN, max(2, len(coords) // 2))})",
             "", "## Clusters", "",
             f"- Clusters: {len([size for label, size in sizes.items() if label >= 0])}",
             f"- Noise: {sizes.get(-1, 0)}", "", "| cluster | size |", "|---|---|"]
    lines += [f"| {label} | {size} |" for label, size in sorted(sizes.items())
              if label >= 0]
    lines += ["", "## Persistent homology (beta1)", ""]
    if loops is None:
        lines += ["- ripser unavailable: beta1 not computed (install `ripser`)."]
    else:
        lines += [f"- Points used: {loops['points']} ({reducer} space, subsampled at {max_points})",
                  f"- Finite H1 bars: {loops['total']}",
                  f"- Beta1 loops (lifetime > {loops['threshold']}): **{loops['significant']}**"]
        if loops["bars"]:
            lines += ["", "| birth | death | lifetime |", "|---|---|---|"]
            lines += [f"| {bar['birth']:.3f} | {bar['death']:.3f} | {bar['lifetime']:.3f} |"
                      for bar in loops["bars"]]
    lines += ["", "## Voids", ""]
    if voids:
        lines += ["Low-density regions far from cluster cores:",
                  "", "| void | x | y | score | nearest cluster | core distance |",
                  "|---|---|---|---|---|---|"]
        lines += [f"| {number} | {void['x']:.3f} | {void['y']:.3f} | {void['score']:.3f} "
                  f"| {void['cluster']} | {void['core_distance']:.3f} |"
                  for number, void in enumerate(voids, 1)]
    else:
        lines += ["No low-density void candidates (corpus too small or fully clustered)."]
    lines += ["", "## Void neighbourhood queries", ""]
    if contexts:
        for context in contexts:
            queries = ", ".join(f"{query} ({count})" for query, count in context["queries"])
            titles = "; ".join(paper["title"] for paper in context["papers"][:3])
            lines += [f"- Void {context['void']}: queries={queries or 'n/a'}",
                      f"  nearest papers: {titles or 'n/a'}"]
    else:
        lines += ["No void contexts available."]
    lines += ["", "## Mapping to GAP-1..6", "",
              "| gap | theme | papers | examples |", "|---|---|---|---|"]
    lines += [f"| {gap} | {GAP_NAMES[gap]} | {coverage[gap]['hits']} | "
              f"{'; '.join(coverage[gap]['examples']) or '—'} |" for gap in GAP_NAMES]
    lines += ["", "Voids combine low-density 2D regions with H1 loops; gaps with low "
              "coverage and nearby void coordinates are the strongest thesis opportunities.", ""]
    TDA_REPORT.write_text("\n".join(lines), encoding="utf-8")
    print(f"[analysis] {len(voids)} voids, beta1="
          f"{loops['significant'] if loops else 'n/a'} -> {TDA_REPORT}")


def main():
    parser = argparse.ArgumentParser(description="UMAP/HDBSCAN/beta1 analysis of paper vectors")
    parser.add_argument("--meta", default=None)
    parser.add_argument("--max-points", type=int, default=2000)
    parser.add_argument("--loop-threshold", type=float, default=0.2)
    args = parser.parse_args()
    run_analysis(args.meta, args.max_points, args.loop_threshold)


if __name__ == "__main__":
    main()
