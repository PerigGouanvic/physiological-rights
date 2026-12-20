#!/usr/bin/env python3
"""Neighbours news feed: read the sources in _data/veille/sources.yml and write
_data/veille/items.json (recent items) and _data/veille/status.json (one line per
feed, so failures show on the page).

Run daily by .github/workflows/veille.yml. Needs PyYAML; everything else is stdlib.
Items already collected are kept for KEEP_DAYS, so a feed that fails for a day
does not empty the page.
"""
import datetime as dt
import email.utils
import html
import json
import re
import sys
import time
import urllib.parse
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "_data" / "veille"
KEEP_DAYS = 60
MAX_PER_FEED = 15
MAX_ITEMS = 400
UA = "Mozilla/5.0 (compatible; physiological-rights-neighbours/1.0; +https://physiological-rights.org/neighbours/)"
NOW = dt.datetime.now(dt.timezone.utc)

ATOM = "{http://www.w3.org/2005/Atom}"


def fetch(url, timeout=30):
    """One retry after a pause when the host is momentarily unavailable (429, 503)."""
    for attempt in (0, 1):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if attempt or e.code not in (429, 503):
                raise
            time.sleep(20)


def parse_date(s):
    if not s:
        return None
    s = s.strip()
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        d = None
    if d is None:
        try:
            d = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            m = re.match(r"(\d{4})[-/ ](\w+)[-/ ]?(\d{1,2})?", s)
            if not m:
                return None
            try:
                d = dt.datetime.strptime(" ".join(x for x in m.groups() if x), "%Y %b %d")
            except ValueError:
                try:
                    d = dt.datetime.strptime(m.group(1) + " " + m.group(2), "%Y %b")
                except ValueError:
                    return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=dt.timezone.utc)
    return d.astimezone(dt.timezone.utc)


def clean(text, limit=280):
    if not text:
        return ""
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) > limit:
        text = text[:limit].rsplit(" ", 1)[0] + "…"
    return text


def parse_feed(raw):
    """Return a list of dicts: title, link, date, summary, origin (publisher, Google News)."""
    root = ET.fromstring(raw)
    out = []
    if root.tag == ATOM + "feed":
        for e in root.findall(ATOM + "entry"):
            link = ""
            for l in e.findall(ATOM + "link"):
                if l.get("rel", "alternate") == "alternate":
                    link = l.get("href", "")
                    break
            summary = e.findtext(ATOM + "summary") or e.findtext(ATOM + "content") or ""
            media = e.find("{http://search.yahoo.com/mrss/}group")
            if media is not None and not summary:
                summary = media.findtext("{http://search.yahoo.com/mrss/}description") or ""
            out.append({
                "title": (e.findtext(ATOM + "title") or "").strip(),
                "link": link,
                "date": parse_date(e.findtext(ATOM + "published") or e.findtext(ATOM + "updated")),
                "summary": summary,
                "origin": "",
            })
    else:
        for e in root.iter("item"):
            src = e.find("source")
            out.append({
                "title": (e.findtext("title") or "").strip(),
                "link": (e.findtext("link") or "").strip(),
                "date": parse_date(e.findtext("pubDate") or e.findtext("{http://purl.org/dc/elements/1.1/}date")),
                "summary": e.findtext("description") or "",
                "origin": (src.text or "").strip() if src is not None else "",
            })
    return out


def youtube_feed(handle):
    page = fetch(f"https://www.youtube.com/@{handle}").decode("utf-8", "replace")
    m = re.search(r'"(?:externalId|channelId)":"(UC[\w-]{22})"', page) or re.search(
        r"channel/(UC[\w-]{22})", page)
    if not m:
        raise RuntimeError("channel id not found")
    return f"https://www.youtube.com/feeds/videos.xml?channel_id={m.group(1)}"


def news_url(query, lang):
    q = urllib.parse.quote(query + " when:30d")
    if lang == "fr":
        return f"https://news.google.com/rss/search?q={q}&hl=fr&gl=FR&ceid=FR:fr"
    return f"https://news.google.com/rss/search?q={q}&hl=en-US&gl=US&ceid=US:en"


def pubmed(term):
    base = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
    q = urllib.parse.urlencode({"db": "pubmed", "term": term, "reldate": 120,
                                "datetype": "edat", "retmax": 10, "retmode": "json"})
    ids = json.loads(fetch(base + "esearch.fcgi?" + q))["esearchresult"]["idlist"]
    if not ids:
        return []
    time.sleep(0.4)
    q = urllib.parse.urlencode({"db": "pubmed", "id": ",".join(ids), "retmode": "json"})
    res = json.loads(fetch(base + "esummary.fcgi?" + q))["result"]
    out = []
    for pid in ids:
        r = res.get(pid, {})
        authors = ", ".join(a["name"] for a in r.get("authors", [])[:4])
        if len(r.get("authors", [])) > 4:
            authors += " et al."
        out.append({
            "title": r.get("title", "").strip(),
            "link": f"https://pubmed.ncbi.nlm.nih.gov/{pid}/",
            "date": parse_date(r.get("epubdate") or r.get("pubdate") or r.get("sortpubdate", "")[:10]),
            "summary": f"{authors.rstrip('.')}. {r.get('fulljournalname', '')}",
            "origin": "PubMed",
        })
    return out


def jobs(cfg):
    """Yield (who, lang, kind, label, function returning items)."""
    for group in ("people", "topics"):
        for p in cfg.get(group, []):
            who, lang = p["name"], p.get("lang", "en")
            for url in p.get("feeds", []) or []:
                yield who, lang, "web", url, (lambda u=url: parse_feed(fetch(u)))
            if p.get("youtube"):
                h = p["youtube"]
                yield who, lang, "video", "youtube.com/@" + h, (lambda h=h: parse_feed(fetch(youtube_feed(h))))
            if p.get("news"):
                u = news_url(p["news"], lang)
                yield who, lang, "news", "Google News: " + p["news"], (lambda u=u: parse_feed(fetch(u)))
            if p.get("pubmed"):
                t = p["pubmed"]
                yield who, lang, "paper", "PubMed: " + t, (lambda t=t: pubmed(t))


def main():
    cfg = yaml.safe_load((DATA / "sources.yml").read_text(encoding="utf-8"))
    old = []
    if (DATA / "items.json").exists():
        old = json.loads((DATA / "items.json").read_text(encoding="utf-8"))
    cutoff = NOW - dt.timedelta(days=KEEP_DAYS)
    seen, items, status = set(), [], []

    for who, lang, kind, label, fn in jobs(cfg):
        try:
            got = fn()
            fresh = [g for g in got if g["link"] and g["date"] and g["date"] >= cutoff]
            fresh.sort(key=lambda g: g["date"], reverse=True)
            for g in fresh[:MAX_PER_FEED]:
                key = g["link"]
                if key in seen:
                    continue
                seen.add(key)
                items.append({
                    "who": who, "lang": lang, "kind": kind,
                    "title": clean(g["title"], 200), "link": g["link"],
                    "date": g["date"].strftime("%Y-%m-%d"),
                    "summary": "" if kind == "news" else clean(g["summary"]),
                    "origin": g["origin"],
                })
            status.append({"who": who, "kind": kind, "source": label, "ok": True,
                           "count": len(fresh), "error": ""})
        except Exception as e:  # one failing feed must not stop the others
            status.append({"who": who, "kind": kind, "source": label, "ok": False,
                           "count": 0, "error": f"{type(e).__name__}: {e}"[:160]})
        time.sleep(1)

    # keep older items from feeds that failed today or no longer list them
    for o in old:
        if o["link"] not in seen and o["date"] >= cutoff.strftime("%Y-%m-%d"):
            seen.add(o["link"])
            items.append(o)

    items.sort(key=lambda i: (i["date"], i["who"]), reverse=True)
    items = items[:MAX_ITEMS]
    (DATA / "items.json").write_text(json.dumps(items, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (DATA / "status.json").write_text(json.dumps(
        {"updated": NOW.strftime("%Y-%m-%d %H:%M UTC"), "feeds": status},
        ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    bad = sum(not s["ok"] for s in status)
    print(f"{len(items)} items, {len(status)} feeds, {bad} failing")
    for s in status:
        if not s["ok"]:
            print("  FAIL", s["source"], s["error"])


if __name__ == "__main__":
    sys.exit(main())
