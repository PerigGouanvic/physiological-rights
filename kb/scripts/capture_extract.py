#!/usr/bin/env python3
"""Extract the useful facts from news pages saved by hand (Ctrl+S).

Reads .mht/.mhtml ("Page Web, un seul fichier"), or plain .html, and prints
one JSON record per file: source URL, title, dates, byline, wire credit
(AP or other), AP "Be Well" tag, funding line, paragraphs, and quotations.

The pages themselves stay out of the public repository (copyright): keep them
in kb/sources/captures/ (git-ignored). Only the extracted facts and our notes
go into _inbox/.

usage: capture_extract.py FILE [FILE ...] [--text]   (--text adds the paragraphs)
"""
import email
import html
import json
import re
import sys
from email import policy

JUNK = ("cookie", "tracking technolog", "newsletter", "advertisement",
        "all rights reserved", "subscribe", "sign up")


def load(path):
    raw = open(path, "rb").read()
    head = raw[:4000].decode("latin-1", "replace")
    loc = re.search(r"Snapshot-Content-Location:\s*(\S+)", head)
    if raw.lstrip().startswith(b"From:") or b"multipart/related" in raw[:4000]:
        msg = email.message_from_bytes(raw, policy=policy.default)
        for part in msg.walk():
            if part.get_content_type() == "text/html":
                data = part.get_payload(decode=True)
                cs = part.get_content_charset() or "utf-8"
                if cs.lower() in ("us-ascii", "ascii"):
                    cs = "utf-8"
                return data.decode(cs, "replace"), loc.group(1) if loc else None
    return raw.decode("utf-8", "replace"), loc.group(1) if loc else None


def meta(h, *names):
    for n in names:
        m = re.search(r'<meta[^>]+(?:property|name)="%s"[^>]+content="([^"]*)"' % re.escape(n), h)
        if m:
            return html.unescape(m.group(1)).strip()
    return None


def clean(s):
    s = html.unescape(re.sub(r"<[^>]+>", "", s))
    s = s.replace("close dialogAdvertisementclose dialog", "")
    return re.sub(r"\s+", " ", s).strip()


def extract(path, with_text=False):
    h, loc = load(path)
    paras = []
    for p in re.findall(r"<p[^>]*>(.*?)</p>", h, re.S):
        t = clean(p)
        if len(t) > 40 and t not in paras and not any(j in t.lower() for j in JUNK):
            paras.append(t)
    body = "\n".join(paras)
    byline = None
    m = re.search(r'class="Page-authors"[^>]*>(.*?)</div>', h, re.S)
    if m:
        byline = clean(m.group(1))
    if not byline:
        m = re.search(r"\bBy ([A-Z][A-Za-z.'-]+(?: [A-Z][A-Za-z.'-]+){1,3})\b", clean(h[:400000]))
        byline = m.group(0) if m else None
    credit = sorted(set(re.findall(r"\b(The Associated Press|Associated Press|\(AP\)|La Presse canadienne|The Canadian Press|Reuters|AFP)\b", body)))
    funding = [t for t in paras if re.search(r"receives (financial )?support", t)]
    quotes = re.findall(r"[“\"]([^”\"]{15,400})[”\"]", body)
    rec = {
        "file": path,
        "url": meta(h, "og:url") or loc,
        "title": meta(h, "og:title", "twitter:title"),
        "published": meta(h, "article:published_time", "datePublished"),
        "modified": meta(h, "article:modified_time", "dateModified"),
        "byline": byline,
        "author_meta": meta(h, "author", "article:author"),
        "site": meta(h, "og:site_name"),
        "wire_credit": credit,
        "be_well": "part of AP’s Be Well coverage" in body or "part of AP's Be Well coverage" in body,
        "funding_line": funding,
        "n_paragraphs": len(paras),
        "quotes": quotes,
    }
    if with_text:
        rec["paragraphs"] = paras
    return rec


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    with_text = "--text" in sys.argv
    for f in args:
        print(json.dumps(extract(f, with_text), ensure_ascii=False, indent=1))
