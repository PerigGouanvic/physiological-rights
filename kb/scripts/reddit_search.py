"""Grep-like search across the Reddit dumps.

Two places are read: kb/reddit/ (whole dumps, one file per sub and kind) and
the private corpus repo physiological-rights-reddit (slimmed, one file per sub
and year: posts/<Sub>/<year>.jsonl.zst), cloned next to this repo or named by
the REDDIT_CORPUS environment variable. When both hold a sub, the corpus repo wins.

Streams each .zst frame-by-frame — no full decompression, no in-memory load.
Matches a regex against title + selftext, returns structured results.
Exposed both as a CLI and as a callable used by the MCP server.

Usage:
    python reddit_search.py "<regex>"
    python reddit_search.py "normal.{0,20}test" --subs MTHFR,B12_Deficiency
    python reddit_search.py "\\bTSH\\b" --min-len 500 --limit 20
    python reddit_search.py "my doctor" --context 120 --sort-by score
"""

from __future__ import annotations

import argparse
import datetime as dt
import io
import json
import os
import re
import sys
from pathlib import Path

import zstandard as zstd

from config import KB_ROOT, REPO_ROOT

REDDIT_DIR = KB_ROOT / "reddit"
CORPUS_DIR = Path(
    os.environ.get("REDDIT_CORPUS") or REPO_ROOT.parent / "physiological-rights-reddit"
)


def iter_items(path: Path):
    """Yield JSON objects from a .zst NDJSON file, skipping decode errors."""
    # max_window_size: the Academic Torrents dumps are compressed with a 2 GB
    # window (--long=31); the default limit would refuse them.
    dctx = zstd.ZstdDecompressor(max_window_size=2**31)
    with path.open("rb") as f, dctx.stream_reader(f) as r:
        buf = io.BufferedReader(r, 1024 * 1024)
        for line in buf:
            if not line.strip():
                continue
            try:
                yield json.loads(line)
            except json.JSONDecodeError:
                continue


def make_snippet(text: str, m: re.Match, ctx: int) -> str:
    start = max(0, m.start() - ctx)
    end = min(len(text), m.end() + ctx)
    prefix = "..." if start > 0 else ""
    suffix = "..." if end < len(text) else ""
    return prefix + text[start:end].replace("\n", " ") + suffix


def all_dumps() -> list[tuple[str, str, Path]]:
    """Every available dump file as (sub, kind, path)."""
    out: list[tuple[str, str, Path]] = []
    for kind in ("posts", "comments"):
        for p in sorted((CORPUS_DIR / kind).glob("*/*.jsonl.zst")):
            out.append((p.parent.name, kind, p))
    seen = {(sub.lower(), kind) for sub, kind, _ in out}
    for p in sorted(REDDIT_DIR.glob("*.jsonl.zst")):
        sub, _, kind = p.name[: -len(".jsonl.zst")].rpartition("_")
        if sub and (sub.lower(), kind) not in seen:
            out.append((sub, kind, p))
    return out


def find_paths(subs: set[str] | None, kinds: tuple[str, ...]) -> list[tuple[str, str, Path]]:
    wanted = {s.lower() for s in subs} if subs else None
    return [
        (sub, kind, p) for sub, kind, p in all_dumps()
        if kind in kinds and (wanted is None or sub.lower() in wanted)
    ]


def permalink_of(item: dict, sub: str, kind: str) -> str:
    """Reddit path of an item; the slimmed corpus keeps ids only."""
    if item.get("permalink"):
        return item["permalink"]
    if kind == "posts":
        return f"/r/{sub}/comments/{item['id']}/" if item.get("id") else ""
    post = (item.get("link_id") or "").removeprefix("t3_")
    return f"/r/{sub}/comments/{post}/_/{item['id']}/" if post and item.get("id") else ""


def search_reddit(
    pattern: str,
    *,
    subs: list[str] | None = None,
    kinds: tuple[str, ...] = ("posts",),
    limit: int = 30,
    min_len: int = 200,
    min_score: int = 0,
    context: int = 120,
    case_sensitive: bool = False,
    sort_by: str = "date",
) -> list[dict]:
    """Run a regex search over Reddit .zst dumps and return structured hits.

    Returns:
        List of dicts with keys: sub, kind, created_utc, date, score,
        num_comments, title, body_len, snippet, permalink, who (slimmed corpus
        only: same code = same account).
    """
    flags = 0 if case_sensitive else re.IGNORECASE
    rx = re.compile(pattern, flags)
    subs_set = set(subs) if subs else None
    paths = find_paths(subs_set, kinds)
    if not paths:
        return []

    results: list[dict] = []
    for sub, kind, path in paths:
        for item in iter_items(path):
            title = item.get("title") or ""
            body = item.get("selftext") if kind == "posts" else item.get("body")
            body = body or ""
            if len(body) < min_len:
                continue
            try:
                score = int(item.get("score", 0))
            except (TypeError, ValueError):
                score = 0
            if score < min_score:
                continue
            text = f"{title}\n\n{body}" if kind == "posts" else body
            m = rx.search(text)
            if not m:
                continue
            permalink = permalink_of(item, sub, kind)
            created = int(item.get("created_utc") or 0)
            results.append({
                "sub": sub,
                "kind": kind,
                "created_utc": created,
                "date": dt.datetime.fromtimestamp(created, dt.UTC).date().isoformat() if created else "",
                "score": score,
                "num_comments": int(item.get("num_comments") or 0),
                "title": title,
                "body_len": len(body),
                "snippet": make_snippet(text, m, context),
                "permalink": f"https://reddit.com{permalink}" if permalink else "",
                "who": item.get("who") or "",
            })

    if sort_by == "date":
        results.sort(key=lambda r: r["created_utc"], reverse=True)
    elif sort_by in ("score", "num_comments"):
        results.sort(key=lambda r: r[sort_by], reverse=True)

    return results[:limit]


def list_reddit_sources() -> list[dict]:
    """Inventory of Reddit dumps: sub, kind, file size, last-modified date."""
    out: dict[tuple[str, str], dict] = {}
    for sub, kind, p in all_dumps():
        st = p.stat()
        e = out.setdefault((sub, kind), {"sub": sub, "kind": kind, "size_mb": 0.0, "modified": ""})
        e["size_mb"] = round(e["size_mb"] + st.st_size / 1_000_000, 2)
        e["modified"] = max(
            e["modified"], dt.datetime.fromtimestamp(st.st_mtime, dt.UTC).date().isoformat()
        )
    return list(out.values())


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("pattern", help="Python regex, case-insensitive by default")
    ap.add_argument("--subs", help="comma-separated subreddit names to restrict")
    ap.add_argument("--limit", type=int, default=30)
    ap.add_argument("--min-len", type=int, default=200)
    ap.add_argument("--min-score", type=int, default=0)
    ap.add_argument("--context", type=int, default=120)
    ap.add_argument("--case-sensitive", action="store_true")
    ap.add_argument("--sort-by", choices=["date", "score", "num_comments"], default="date")
    ap.add_argument("--kinds", default="posts", help="posts,comments")
    args = ap.parse_args()

    subs = [s.strip() for s in args.subs.split(",")] if args.subs else None
    kinds = tuple(k.strip() for k in args.kinds.split(",") if k.strip())

    results = search_reddit(
        args.pattern,
        subs=subs,
        kinds=kinds,
        limit=args.limit,
        min_len=args.min_len,
        min_score=args.min_score,
        context=args.context,
        case_sensitive=args.case_sensitive,
        sort_by=args.sort_by,
    )

    sys.stderr.write(f"{len(results)} results shown\n\n")
    for r in results:
        print(f"[{r['date']}] r/{r['sub']} — {r['title'][:100]}")
        print(f"  score={r['score']} comments={r['num_comments']} bodylen={r['body_len']} kind={r['kind']}")
        print(f"  {r['permalink']}")
        print(f"  >> {r['snippet']}")
        print()


if __name__ == "__main__":
    main()
