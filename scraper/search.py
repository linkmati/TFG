"""Search arXiv, OpenAlex and Semantic Scholar; dedupe into papers/meta.json."""
import argparse, json, re, time
import xml.etree.ElementTree as ET
from pathlib import Path
import requests
from .config import (ARXIV_API, ARXIV_MAX, DEFAULT_SOURCES, MAILTO, META_PATH, OPENALEX_API,
                     OPENALEX_MAX, OPENALEX_PER_PAGE, OPENALEX_TARGET, QUERY_CLUSTERS,
                     REQUEST_DELAY, S2_API, S2_MAX, TIMEOUT, USER_AGENT, ensure_dirs, paper_id)

ATOM = {"a": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}
HEADERS = {"User-Agent": USER_AGENT}

# On-target vocabulary for the TTRPG + maths + AI balance domain. The bulk
# harvester is deliberately strict: generic ML papers without a tabletop,
# mathematical-modelling or balance angle are discarded.
TTRPG_TERMS = ["tabletop", "ttrpg", "role-playing game", "role playing game",
               "dungeons dragons", "d&d", "pathfinder", "draw steel", "nimble", "lancer",
               "powered by the apocalypse", "blades in the dark"]
MATH_TERMS = ["markov", "lanchester", "probability", "dice", "stochastic", "bayesian",
              "sobol", "brier", "calibration", "game balance", "threat rating", "nash",
              "monte carlo"]
AI_TERMS = ["machine learning", "reinforcement learning", "ppo", "mcts", "map-elites",
            "quality-diversity", "llm", "dynamic difficulty", "ordinal regression", "xgboost",
            "shap", "symbolic regression", "surrogate"]
BALANCE_TERMS = ["game balance", "balance", "encounter", "dice", "combat"]
BULK_QUERIES = [
    "tabletop role-playing game balance",
    "Dungeons Dragons combat Markov chain",
    "Pathfinder encounter balance XP",
    "Lanchester tabletop combat",
    "MAP-Elites game design balance",
    "reinforcement learning D&D combat",
    "Bayesian optimization game rules",
    "ordinal regression monster level",
    "dynamic difficulty adjustment tabletop",
    "Monte Carlo TTRPG encounter",
    "Challenge Rating calibration",
    "dice probability combat resolution",
]
# Variants used when the 12 seeds cannot reach the requested corpus size.
BULK_QUERY_EXTENSIONS = [
    "D&D combat probability model",
    "tabletop wargame simulation machine learning",
    "role-playing game encounter difficulty model",
    "Pathfinder 2e math balance",
    "Dungeons and Dragons statistics",
    "TTRPG game design mathematics",
    "dice pool probability distribution RPG",
    "combat simulation Monte Carlo role-playing",
    "game balance reinforcement learning",
    "boss encounter balance machine learning",
    "monster stat block difficulty prediction",
    "tabletop game playtesting AI",
    "procedural content generation balance games",
    "quality diversity game balancing",
    "evolutionary game design balance",
    "Bayesian calibration game difficulty",
    "surrogate model game design optimization",
    "large language model game mastering",
    "LLM dungeon master",
    "win rate prediction game balance",
    "ordinal classification difficulty game",
    "player modeling difficulty adaptation",
    "Markov chain combat resolution RPG",
    "Lanchester model game combat",
    "Sobol sensitivity game rules",
    "Nash equilibrium game balance",
    "Monte Carlo playtesting",
    "dynamic difficulty adjustment role-playing game",
    "tabletop game balance mathematical model",
    "reinforcement learning tabletop game",
    "Dungeons & Dragons encounter design",
    "D&D 5e challenge rating",
    "Pathfinder 2e encounter building",
    "TTRPG combat simulator",
    "tabletop RPG probability",
    "roleplaying game dice mechanics",
    "game master AI",
    "solo role-playing game",
    "board game balance simulation",
    "tabletop game AI playtesting",
    "LLM role-playing game evaluation",
    "monster manual statistics",
    "RPG character optimization",
    "combat encounter difficulty model",
    "tabletop game mathematical analysis",
    "game balance Monte Carlo simulation",
    "dice mechanics probability analysis",
    "wargame balance simulation",
    "Dungeons and Dragons machine learning",
    "tabletop RPG large language model",
    "quality diversity role-playing game",
    "game difficulty Bayesian model",
]
EXPANDED_BULK_QUERIES = BULK_QUERIES + BULK_QUERY_EXTENSIONS


def _norm(text):
    """Lowercase, punctuation-free form so 'role-playing' == 'role playing'."""
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", (text or "").lower())).strip()


def _term_match(term, raw, norm):
    """Boundary-aware term match; keeps 'd&d' from collapsing to 'd d'."""
    if term == "d&d":
        return re.search(r"\bd\s*&\s*d\b", raw) is not None
    raw_pattern = re.escape(term).replace(r"\ ", r"[\s\-]+")
    if re.search(rf"(?<![a-z0-9]){raw_pattern}(?![a-z0-9])", raw):
        return True
    pattern = _norm(term)
    if len(pattern) < 3:  # avoid 1-2 char false positives such as "d d"
        return False
    return re.search(rf"\b{re.escape(pattern)}\b", norm) is not None


def _hits(raw, norm, terms):
    return sum(1 for term in terms if _term_match(term, raw, norm))


def relevance_score(record):
    """On-target score: 0 means discard; otherwise weighted count of term hits.

    Qualification follows the thesis filter: any TTRPG marker, or a
    mathematics + AI + balance/combat combination. TTRPG hits are weighted so
    tabletop papers rank above generic ML that happens to mention calibration.
    """
    raw = f"{record.get('title') or ''} {record.get('abstract') or ''}".lower()
    norm = _norm(raw)
    if not norm:
        return 0
    ttrpg = _hits(raw, norm, TTRPG_TERMS)
    maths = _hits(raw, norm, MATH_TERMS)
    ai = _hits(raw, norm, AI_TERMS)
    focus = any(term in norm for term in BALANCE_TERMS)
    if not (ttrpg or (maths and ai and focus)):
        return 0
    return ttrpg * 3 + maths + ai


def clean(text):
    return re.sub(r"\s+", " ", text or "").strip()


def _get(url, params, retries=0):
    for attempt in range(retries + 1):
        try:
            response = requests.get(url, params=params, headers=HEADERS, timeout=TIMEOUT)
            if response.status_code == 429 and attempt < retries:
                retry_after = response.headers.get("Retry-After", "")
                delay = float(retry_after) if retry_after.isdigit() else min(10, 2 ** (attempt + 1))
                print(f"[warn] rate limited; sleeping {delay:.0f}s")
                time.sleep(delay)
                continue
            response.raise_for_status()
            return response
        except requests.RequestException as exc:
            status = getattr(getattr(exc, "response", None), "status_code", None)
            retryable = status is None or status == 429 or status >= 500
            if attempt < retries and retryable:
                time.sleep(2 ** (attempt + 1))
                continue
            print(f"[warn] request failed ({url}): {exc}")
            return None


def _year(value):
    match = re.search(r"\b(19|20)\d{2}\b", str(value or ""))
    return int(match.group(0)) if match else None


def _inverted_abstract(inverted):
    words = [(pos, word) for word, positions in (inverted or {}).items() for pos in positions]
    return " ".join(word for _, word in sorted(words))


def _record(title, authors, year, venue, ids, url, pdf_url, abstract, query, source):
    return {"title": title, "authors": [a for a in authors if a], "year": year, "venue": venue,
            "ids": ids, "url": url, "pdf_url": pdf_url, "abstract": abstract,
            "query_source": query, "source": source}


def _arxiv_fetch(search_query, query, max_results):
    response = _get(ARXIV_API, {"search_query": search_query, "start": 0,
                                "max_results": max_results, "sortBy": "relevance"})
    if response is None:
        return []
    try:
        root = ET.fromstring(response.content)
    except ET.ParseError as exc:
        print(f"[warn] arXiv XML parse error: {exc}")
        return []
    results = []
    for entry in root.findall("a:entry", ATOM):
        title = clean(entry.findtext("a:title", default="", namespaces=ATOM))
        if not title:
            continue
        url = clean(entry.findtext("a:id", default="", namespaces=ATOM))
        arxiv_id = re.sub(r"v\d+$", "", url.rsplit("/abs/", 1)[-1]) if "/abs/" in url else ""
        pdf_url = next((link.attrib.get("href", "") for link in entry.findall("a:link", ATOM)
                        if link.attrib.get("title") == "pdf"), "")
        doi = clean(entry.findtext("arxiv:doi", default="", namespaces=ATOM))
        ids = {"arxiv": arxiv_id} if arxiv_id else {}
        if doi:
            ids["doi"] = doi.replace("https://doi.org/", "")
        authors = [clean(a.findtext("a:name", default="", namespaces=ATOM))
                   for a in entry.findall("a:author", ATOM)]
        results.append(_record(
            title, authors, _year(entry.findtext("a:published", default="", namespaces=ATOM)),
            "arXiv", ids, url, pdf_url or (f"https://arxiv.org/pdf/{arxiv_id}.pdf" if arxiv_id else ""),
            clean(entry.findtext("a:summary", default="", namespaces=ATOM)), query, "arxiv"))
    return results


def search_arxiv(query, max_results=ARXIV_MAX):
    """Exact phrase first; if empty, retry with a loose arXiv query."""
    results = _arxiv_fetch(f'all:"{query}"', query, max_results)
    if results:
        return results
    print("[search] arXiv phrase empty; retrying loose query")
    return _arxiv_fetch(f"all:{query}", query, max_results)


def _openalex_work(work, query):
    """Convert one OpenAlex work into the shared record schema."""
    title = clean(work.get("title"))
    if not title:
        return None
    ids = {}
    doi = (work.get("doi") or "").replace("https://doi.org/", "").lower()
    if doi:
        ids["doi"] = doi
    if work.get("id"):
        ids["openalex"] = work["id"]
    location, best = work.get("primary_location") or {}, work.get("best_oa_location") or {}
    source = location.get("source") or {}
    authors = [clean((a.get("author") or {}).get("display_name"))
               for a in work.get("authorships", [])]
    return _record(
        title, authors, work.get("publication_year"), clean(source.get("display_name")), ids,
        work.get("doi") or work.get("id") or "",
        best.get("pdf_url") or location.get("pdf_url") or (work.get("open_access") or {}).get("oa_url") or "",
        clean(_inverted_abstract(work.get("abstract_inverted_index"))), query, "openalex")


def search_openalex(query, max_results=OPENALEX_MAX):
    """Search OpenAlex (no key needed, mailto is polite-pool)."""
    response = _get(OPENALEX_API, {"search": query, "per-page": max_results, "mailto": MAILTO})
    if response is None:
        return []
    try:
        works = response.json().get("results", [])
    except ValueError:
        print("[warn] OpenAlex returned invalid JSON")
        return []
    return [record for record in (_openalex_work(work, query) for work in works) if record]


def search_openalex_bulk(queries, target_total=OPENALEX_TARGET, per_query=400,
                         out=META_PATH):
    """Cursor-paginated, on-target OpenAlex harvest.

    Scans up to ``per_query`` kept papers per query, keeps only records passing
    ``relevance_score`` and stores the score in ``record["relevance"]``.
    """
    collected = []
    date_filter = "from_publication_date:2015-01-01"
    # OpenAlex has no "proceedings-article" type; proceedings papers are
    # indexed as articles, so article|preprint covers the thesis corpus.
    work_filter = f"{date_filter},type:article|preprint"
    for number, query in enumerate(queries, 1):
        print(f"[bulk] {number}/{len(queries)} {query}")
        cursor, kept, page, filter_value, use_cursor = "*", 0, 0, work_filter, True
        while kept < per_query and page < 10:
            if page or number > 1:
                time.sleep(0.5)
            params = {"search": query, "per-page": OPENALEX_PER_PAGE,
                      "mailto": MAILTO, "filter": filter_value}
            if use_cursor:
                params["cursor"] = cursor
            else:
                params["page"] = page + 1
            response = _get(OPENALEX_API, params, retries=4)
            if response is None and use_cursor and page:
                print("[bulk] cursor rejected; switching to page pagination")
                use_cursor = False
                page_params = {key: value for key, value in params.items() if key != "cursor"}
                page_params["page"] = page + 1
                response = _get(OPENALEX_API, page_params, retries=4)
            if response is None:
                break
            try:
                payload = response.json()
            except ValueError:
                print("[bulk] OpenAlex returned invalid JSON")
                break
            works = payload.get("results") or []
            for work in works:
                record = _openalex_work(work, query)
                if record is None:
                    continue
                score = relevance_score(record)
                if not score:
                    continue
                record["relevance"] = score
                collected.append(record)
                kept += 1
            total = (payload.get("meta") or {}).get("count")
            print(f"[bulk]   page {page + 1}: kept {kept} (corpus total {len(collected)}"
                  f" / api {total})")
            if use_cursor:
                cursor = (payload.get("meta") or {}).get("next_cursor")
                if not cursor:
                    use_cursor = False
            page += 1
            if not works or (not use_cursor and len(works) < OPENALEX_PER_PAGE):
                break
    records = dedupe(collected)
    for record in records:
        record["relevance"] = relevance_score(record) or record.get("relevance", 1)
    records.sort(key=lambda record: record.get("relevance", 0), reverse=True)
    records = records[:target_total]
    ensure_dirs()
    save_meta(records, out)
    print(f"[bulk] {len(records)} on-target papers -> {out}")
    return records


def search_semanticscholar(query, max_results=S2_MAX):
    """Semantic Scholar search with exponential backoff (429-friendly)."""
    params = {"query": query, "limit": max_results,
              "fields": "title,abstract,year,venue,authors,externalIds,openAccessPdf,url"}
    for attempt in range(3):
        try:
            response = requests.get(S2_API, params=params, headers=HEADERS, timeout=TIMEOUT)
            if response.status_code == 429:
                time.sleep(2 ** (attempt + 1))
                continue
            response.raise_for_status()
            results = []
            for paper in response.json().get("data", []):
                title = clean(paper.get("title"))
                if not title:
                    continue
                ext = paper.get("externalIds") or {}
                ids = {key: ext[field] for key, field in
                       (("arxiv", "ArXiv"), ("doi", "DOI"), ("s2", "CorpusId")) if ext.get(field)}
                if paper.get("paperId"):
                    ids["s2"] = paper["paperId"]
                results.append(_record(
                    title, [clean(a.get("name")) for a in paper.get("authors", [])],
                    paper.get("year"), clean(paper.get("venue")), ids, paper.get("url") or "",
                    (paper.get("openAccessPdf") or {}).get("url") or "",
                    clean(paper.get("abstract")), query, "semanticscholar"))
            return results
        except (requests.RequestException, ValueError) as exc:
            print(f"[warn] Semantic Scholar attempt {attempt + 1} failed: {exc}")
            time.sleep(2 ** (attempt + 1))
    return []


def dedupe(records):
    """Dedupe by DOI, arXiv id and normalized title; merge missing metadata."""
    output, keys = [], {}
    for record in records:
        ids = record.get("ids") or {}
        candidates = ([f"doi:{ids['doi'].lower()}"] if ids.get("doi") else []) + \
                     ([f"arxiv:{re.sub(r'v\d+$', '', ids['arxiv'])}"] if ids.get("arxiv") else []) + \
                     ([f"title:{re.sub(r'[^a-z0-9]+', '', record['title'].lower())}"]
                      if record.get("title") else [])
        index = next((keys[key] for key in candidates if key in keys), None)
        if index is None:
            index = len(output)
            output.append(record)
        else:
            target = output[index]
            for field in ("abstract", "pdf_url", "year", "venue", "url"):
                if not target.get(field) and record.get(field):
                    target[field] = record[field]
            target.setdefault("ids", {})
            for key, value in ids.items():
                target["ids"].setdefault(key, value)
            if len(record.get("authors") or []) > len(target.get("authors") or []):
                target["authors"] = record["authors"]
        for key in candidates:
            keys[key] = index
    for record in output:
        record["id"] = paper_id(record)
    return output


def save_meta(records, path=META_PATH):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    return path


def search_all(queries=None, max_per_query=None, sources=None, out=META_PATH,
               target_total=None):
    queries, sources = queries or QUERY_CLUSTERS, tuple(sources or DEFAULT_SOURCES)
    searchers = {"arxiv": search_arxiv, "openalex": search_openalex,
                 "openalex_bulk": search_openalex_bulk,
                 "semanticscholar": search_semanticscholar}
    defaults = {"arxiv": ARXIV_MAX, "openalex": OPENALEX_MAX, "semanticscholar": S2_MAX}
    collected = []
    if "openalex_bulk" in sources:
        sources = tuple(source for source in sources if source != "openalex_bulk")
        collected.extend(search_openalex_bulk(
            queries, target_total or OPENALEX_TARGET, max_per_query or 400, out))
    for number, query in enumerate(queries, 1):
        print(f"[search] {number}/{len(queries)} {query}")
        for source in sources:
            function = searchers.get(source)
            if function is None:
                print(f"[warn] unknown source: {source}")
                continue
            results = function(query, max_per_query or defaults[source])
            print(f"[search]   {source}: {len(results)}")
            collected.extend(results)
            time.sleep(REQUEST_DELAY)
    records = dedupe(collected)
    ensure_dirs()
    save_meta(records, out)
    print(f"[search] {len(records)} unique papers -> {out}")
    return records


def main():
    parser = argparse.ArgumentParser(description="Search paper APIs and save papers/meta.json")
    parser.add_argument("--out", default=str(META_PATH))
    parser.add_argument("--max", type=int, default=None, help="max results per query per source")
    parser.add_argument("--query", action="append", help="override query cluster (repeatable)")
    parser.add_argument("--sources", default=",".join(DEFAULT_SOURCES),
                        help="comma list: arxiv,openalex,openalex_bulk,semanticscholar")
    parser.add_argument("--bulk", action="store_true",
                        help="cursor-paginated on-target OpenAlex harvest")
    parser.add_argument("--target", type=int, default=OPENALEX_TARGET,
                        help="target number of on-target papers for --bulk")
    args = parser.parse_args()
    if args.bulk:
        search_openalex_bulk(args.query or EXPANDED_BULK_QUERIES, args.target,
                             args.max or 400, args.out)
    else:
        search_all(args.query, args.max, args.sources.split(","), args.out)


if __name__ == "__main__":
    main()
