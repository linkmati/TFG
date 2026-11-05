"""Search arXiv, OpenAlex and Semantic Scholar; dedupe into papers/meta.json."""
import argparse, json, re, time
import xml.etree.ElementTree as ET
from pathlib import Path
import requests
from .config import (ARXIV_API, ARXIV_MAX, DEFAULT_SOURCES, MAILTO, META_PATH, OPENALEX_API,
                     OPENALEX_MAX, QUERY_CLUSTERS, REQUEST_DELAY, S2_API, S2_MAX, TIMEOUT,
                     USER_AGENT, ensure_dirs, paper_id)

ATOM = {"a": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}
HEADERS = {"User-Agent": USER_AGENT}


def clean(text):
    return re.sub(r"\s+", " ", text or "").strip()


def _get(url, params):
    try:
        response = requests.get(url, params=params, headers=HEADERS, timeout=TIMEOUT)
        response.raise_for_status()
        return response
    except requests.RequestException as exc:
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
    results = []
    for work in works:
        title = clean(work.get("title"))
        if not title:
            continue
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
        results.append(_record(
            title, authors, work.get("publication_year"), clean(source.get("display_name")), ids,
            work.get("doi") or work.get("id") or "",
            best.get("pdf_url") or location.get("pdf_url") or (work.get("open_access") or {}).get("oa_url") or "",
            clean(_inverted_abstract(work.get("abstract_inverted_index"))), query, "openalex"))
    return results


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


def search_all(queries=None, max_per_query=None, sources=None, out=META_PATH):
    queries, sources = queries or QUERY_CLUSTERS, tuple(sources or DEFAULT_SOURCES)
    searchers = {"arxiv": search_arxiv, "openalex": search_openalex,
                 "semanticscholar": search_semanticscholar}
    defaults = {"arxiv": ARXIV_MAX, "openalex": OPENALEX_MAX, "semanticscholar": S2_MAX}
    collected = []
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
                        help="comma list: arxiv,openalex,semanticscholar")
    args = parser.parse_args()
    search_all(args.query, args.max, args.sources.split(","), args.out)


if __name__ == "__main__":
    main()
