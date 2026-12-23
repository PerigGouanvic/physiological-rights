#!/usr/bin/env python3
"""Add highlighted key sentences to existing source records.

Usage: scripts/add_marks.py marks.json
  marks.json: {"<sid>": {"<excerpt key>": ["exact phrase", ...]}}

Every phrase must be found word for word in the excerpt, otherwise the script
stops before writing anything. Updates _sources/<sid>.md and its spec.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def q(v):
    return json.dumps(v, ensure_ascii=False)


def main(path):
    todo = json.loads(Path(path).read_text(encoding="utf-8"))
    out = []
    for sid, keys in todo.items():
        md = ROOT / "_sources" / f"{sid}.md"
        text = md.read_text(encoding="utf-8")
        spec_p = ROOT / "_audit/source-specs" / f"{sid}.json"
        spec = json.loads(spec_p.read_text(encoding="utf-8")) if spec_p.exists() else None
        for key, marks in keys.items():
            m = re.search(r'(  - key: "?%s"?\n    where: [^\n]*\n)(    marks:\n(?:      - [^\n]*\n)*)?(    paras:\n(?:      - [^\n]*\n)+)' % re.escape(key), text)
            if not m:
                raise SystemExit(f"{sid}: excerpt {key!r} not found")
            paras = [json.loads(l[8:]) for l in m.group(3).rstrip("\n").split("\n")[1:]]
            old = [json.loads(l[8:]) for l in (m.group(2) or "").rstrip("\n").split("\n")[1:]]
            for k in marks:
                if not any(k in p for p in paras):
                    raise SystemExit(f"{sid}/{key}: phrase not in excerpt: {k!r}")
            allm = old + [k for k in marks if k not in old]
            block = "    marks:\n" + "".join(f"      - {q(k)}\n" for k in allm)
            text = text[:m.start()] + m.group(1) + block + m.group(3) + text[m.end():]
            if spec:
                for ex in spec.get("excerpts", []):
                    if ex["key"] == key:
                        ex["marks"] = allm
        out.append((md, text, spec_p, spec))
    for md, text, spec_p, spec in out:
        md.write_text(text, encoding="utf-8")
        if spec:
            spec_p.write_text(json.dumps(spec, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(out)} records updated")


if __name__ == "__main__":
    main(sys.argv[1])
