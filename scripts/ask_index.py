"""Build the index behind /ask/ (search by meaning, run in the reader's browser).

    bundle exec jekyll build -d /tmp/site
    pip install openvino tokenizers numpy lxml
    python3 scripts/ask_index.py /tmp/site <folder holding model.onnx and tokenizer.json>

Reads the rendered pages, cuts them into passages, writes assets/ask/passages.json
and assets/ask/vectors.bin (768 signed bytes per passage, same order).
Passages already in the index keep their vector: only new text is computed.
Model: MongoDB/mdbr-leaf-ir, revision 4262131b32c3182bd06e67e92ae69d7bd66e0c5c, Apache 2.0.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

import numpy as np
from lxml import html as H

OUT = Path(__file__).resolve().parents[1] / "assets" / "ask"
SECTIONS = ["rights", "drugs", "definitions", "critique", "editorials", "resources", "currents",
            "did-you-know", "glossary", "about"]
SINGLE = ["faq", "where-to-start", "about"]
SKIP = {"references", "sources", "bibliography", "see also", "related pages", "further reading"}
SHORT, LONG = 280, 900
DIM = 768
NOTE = "\ue000"  # stands for a note marker while a page is read
squeeze = lambda s: re.sub(r"\s+", " ", s).strip()  # noqa: E731


def opening(el) -> str:
    """The first words of a block, stopping at the first note marker: used to land on the passage."""
    raw = squeeze("".join(el.itertext()))
    words = raw.split(NOTE)[0].split(" ")[:9]
    return " ".join(words) if len(words) >= 3 else ""


def blocks(main):
    """(kind, text, heading id, opening words) in reading order."""
    for a in main.xpath(".//a[contains(concat(' ', @class, ' '), ' cite ')] | .//sup[a]"):
        a.text, a[:] = NOTE, []
    for el in main.xpath(".//figure | .//script | .//style | .//svg | .//nav | .//form | .//button"):
        el.drop_tree()
    for el in main.iter("h1", "h2", "h3", "h4", "p", "li", "tr", "dd"):
        if el.tag in ("p", "dd") and el.xpath("ancestor::li | ancestor::td"):
            continue
        if el.tag == "li" and el.xpath(".//li"):
            for sub in el.xpath("./ul | ./ol"):
                sub.tail = None
        if el.tag == "tr":
            text = " · ".join(t for c in el.xpath("./td") if (t := squeeze("".join(c.itertext()))))
        elif el.tag == "li":
            text = "".join(t for t in el.itertext()) if not el.xpath("./ul | ./ol") else "".join(
                el.xpath("./text() | ./*[not(self::ul or self::ol)]//text()"))
        else:
            text = "".join(el.itertext())
        text = squeeze(text.replace(NOTE, ""))
        links = squeeze("".join(el.xpath(".//a//text()")).replace(NOTE, ""))
        if not text or (el.tag == "li" and len(text) < 160 and len(links) > 0.6 * len(text)):
            continue  # a list of links points elsewhere, it says nothing itself
        yield el.tag, text, el.get("id") or "", opening((el.xpath("./td") or [el])[0])


def page(path: Path, url: str) -> list[dict]:
    doc = H.fromstring(path.read_text(encoding="utf-8"))
    main = doc.xpath("//main")
    if not main or (doc.get("lang") or "en") != "en" or doc.xpath("//meta[@name='robots'][contains(@content,'noindex')]"):
        return []
    title, section, anchor, out, buf = "", "", "", [], []

    def flush():
        if buf:
            text = "\n".join(b[0] for b in buf)
            if len(text) >= 60:
                out.append({"u": url, "a": anchor, "f": next((b[1] for b in buf if b[1]), ""),
                            "t": title, "s": section, "x": text})
            buf.clear()

    for tag, text, ident, start in blocks(main[0]):
        if tag[0] == "h" and tag[1:].isdigit():
            flush()
            if tag == "h1":
                title = title or text
                section, anchor = "", ""
            else:
                section, anchor = text, ident
            continue
        if section.lower().strip(" :") in SKIP:
            continue
        if buf and sum(len(b[0]) for b in buf) + len(text) > LONG:
            flush()
        buf.append((text, start))
        if sum(len(b[0]) for b in buf) >= SHORT and tag in ("p", "dd"):
            flush()
    flush()
    if not title or url.startswith("/did-you-know/"):  # those pages share one generic heading
        title = squeeze(doc.xpath("string(//title)")).rsplit(" — ", 1)[0]
    return [{**p, "t": title} for p in out]


def passages(site: Path) -> list[dict]:
    out, seen = [], set()
    files = [p for s in SECTIONS for p in sorted((site / s).glob("*/index.html"))]
    files += [site / s / "index.html" for s in SINGLE]
    for p in files:
        for d in page(p, "/" + p.parent.relative_to(site).as_posix() + "/"):
            if d["x"] not in seen:
                seen.add(d["x"])
                out.append(d)
    return out


def full(p: dict) -> str:
    return f"{p['t']} — {p['s']}\n\n{p['x']}" if p["s"] else f"{p['t']}\n\n{p['x']}"


def key(p: dict) -> str:
    return hashlib.sha256(full(p).encode()).hexdigest()[:12]


def embed(texts: list[str], model: Path) -> np.ndarray:
    import openvino as ov
    from tokenizers import Tokenizer
    tk = Tokenizer.from_file(str(model / "tokenizer.json"))
    tk.enable_truncation(384)
    tk.no_padding()
    net = ov.Core().compile_model(str(model / "model.onnx"), "CPU", {"INFERENCE_PRECISION_HINT": "f32"})
    out = []
    for t in texts:
        e = tk.encode(t)
        ids = np.array([e.ids], np.int64)
        v = net({"input_ids": ids, "attention_mask": np.ones_like(ids), "token_type_ids": np.zeros_like(ids)})
        v = v["sentence_embedding"][0]
        out.append(v / np.linalg.norm(v))
    return np.asarray(out, np.float32).reshape(-1, DIM)


def main() -> None:
    site, model = Path(sys.argv[1]), Path(sys.argv[2])
    new, known = passages(site), {}
    if (OUT / "passages.json").exists():
        old = json.loads((OUT / "passages.json").read_text(encoding="utf-8"))["passages"]
        vec = np.fromfile(OUT / "vectors.bin", np.int8).reshape(-1, DIM)
        known = {key(p): v for p, v in zip(old, vec, strict=True)}
    todo = [p for p in new if key(p) not in known]
    if todo:
        v = embed([full(p) for p in todo], model)
        known |= {key(p): x for p, x in zip(todo, np.clip(np.round(v * 512), -127, 127).astype(np.int8), strict=True)}
    OUT.mkdir(parents=True, exist_ok=True)
    np.stack([known[key(p)] for p in new]).tofile(OUT / "vectors.bin")
    body = ",\n".join(json.dumps(p, ensure_ascii=False, separators=(",", ":")) for p in new)
    (OUT / "passages.json").write_text(f'{{"passages":[\n{body}\n]}}\n', encoding="utf-8")
    print(f"{len(new)} passages from {len({p['u'] for p in new})} pages, {len(todo)} computed")


if __name__ == "__main__":
    main()
