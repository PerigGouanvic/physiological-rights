"""Fetch per-subreddit Reddit dumps from an Academic Torrents archive.

The "top 40k subreddits" torrents (Pushshift data repackaged by Watchful1)
hold one file per subreddit and kind, e.g. `Supplements_submissions.zst`
and `Supplements_comments.zst`. A torrent client can fetch only the files
it is told to, so we never download the whole multi-terabyte archive: we
read the file list from the .torrent, pick the subreddits we want, and let
aria2c download just those files.

The fetched files are moved to kb/reddit/<sub>_posts.jsonl.zst and
kb/reddit/<sub>_comments.jsonl.zst, the names reddit_search.py already reads.
Their content (zstd-compressed NDJSON, Pushshift fields) needs no conversion;
only the zstd window is larger (--long=31), which the readers now accept.

Usage:
    # what the torrent holds for the base list (kb/reddit-subs.txt), with sizes
    python reddit_torrent.py list <file.torrent>

    # download the base list, posts and comments
    python reddit_torrent.py fetch <file.torrent>

    # on demand: one or more extra subs (e.g. a pathology sub for a fiche)
    python reddit_torrent.py fetch <file.torrent> --subs Hashimotos,POTS

    # posts only
    python reddit_torrent.py fetch <file.torrent> --kinds posts

Requires aria2c (apt install aria2 / brew install aria2). The .torrent file
is downloaded by hand from the archive's Academic Torrents page.
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

KB_ROOT = Path(__file__).resolve().parents[1]
REDDIT_DIR = KB_ROOT / "reddit"
STAGING_DIR = REDDIT_DIR / "_torrent"
BASE_LIST = KB_ROOT / "reddit-subs.txt"

# torrent file suffix -> kind name used in kb/reddit/
KIND_SUFFIX = {"posts": "_submissions.zst", "comments": "_comments.zst"}


# --- minimal bencode decoder (no third-party dependency) -------------------

def _bdecode(data: bytes, i: int = 0):
    c = data[i:i + 1]
    if c == b"i":
        end = data.index(b"e", i)
        return int(data[i + 1:end]), end + 1
    if c == b"l":
        i += 1
        out = []
        while data[i:i + 1] != b"e":
            v, i = _bdecode(data, i)
            out.append(v)
        return out, i + 1
    if c == b"d":
        i += 1
        out = {}
        while data[i:i + 1] != b"e":
            k, i = _bdecode(data, i)
            v, i = _bdecode(data, i)
            out[k] = v
        return out, i + 1
    colon = data.index(b":", i)
    n = int(data[i:colon])
    start = colon + 1
    return data[start:start + n], start + n


def torrent_files(torrent: Path) -> list[tuple[int, str, int]]:
    """Return (aria2c 1-based index, path inside torrent, size) for each file."""
    meta, _ = _bdecode(torrent.read_bytes())
    info = meta[b"info"]
    if b"files" not in info:  # single-file torrent
        return [(1, info[b"name"].decode("utf-8", "replace"), info[b"length"])]
    out = []
    for idx, f in enumerate(info[b"files"], start=1):
        parts = [p.decode("utf-8", "replace") for p in f[b"path"]]
        out.append((idx, "/".join(parts), f[b"length"]))
    return out


# --- selection --------------------------------------------------------------

def read_base_list() -> list[str]:
    subs = []
    for line in BASE_LIST.read_text(encoding="utf-8").splitlines():
        name = line.split("#", 1)[0].strip()
        if name:
            subs.append(name)
    return subs


def select(files, subs: list[str], kinds: list[str]):
    """Map (sub, kind) -> torrent file entry, and list what is missing."""
    by_name = {Path(path).name.lower(): (idx, path, size) for idx, path, size in files}
    chosen, missing = [], []
    for sub in subs:
        for kind in kinds:
            key = (sub + KIND_SUFFIX[kind]).lower()
            if key in by_name:
                idx, path, size = by_name[key]
                real = Path(path).name[: -len(KIND_SUFFIX[kind])]  # torrent's casing
                chosen.append((real, kind, idx, path, size))
            else:
                missing.append((sub, kind))
    return chosen, missing


def human(n: int) -> str:
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if n < 1024 or unit == "TB":
            return f"{n:.1f} {unit}" if unit != "B" else f"{n} B"
        n /= 1024
    return str(n)


def report(chosen, missing) -> None:
    total = 0
    for sub, kind, idx, path, size in chosen:
        total += size
        print(f"  {sub:<24} {kind:<9} {human(size):>10}   [{idx}] {path}")
    print(f"  -- {len(chosen)} fichiers, {human(total)}")
    if missing:
        print("\nAbsents du torrent (hors top 40k ?) — à prendre via reddit_download.py :")
        for sub, kind in missing:
            print(f"  {sub} ({kind})")


# --- commands ----------------------------------------------------------------

def cmd_fetch(torrent: Path, chosen) -> None:
    if not chosen:
        print("Rien à télécharger.")
        return
    if shutil.which("aria2c") is None:
        sys.exit("aria2c introuvable : apt install aria2 (ou brew install aria2).")
    STAGING_DIR.mkdir(parents=True, exist_ok=True)
    indices = ",".join(str(c[2]) for c in chosen)
    cmd = [
        "aria2c",
        f"--select-file={indices}",
        f"--dir={STAGING_DIR}",
        "--seed-time=0",                    # stop once our files are complete
        "--bt-remove-unselected-file=true",  # drop the edge pieces of neighbours
        "--file-allocation=none",
        "--continue=true",                  # safe to re-run after interruption
        "--summary-interval=60",
        str(torrent),
    ]
    print("$ " + " ".join(cmd))
    subprocess.run(cmd, check=True)

    REDDIT_DIR.mkdir(parents=True, exist_ok=True)
    for sub, kind, idx, path, size in chosen:
        src = STAGING_DIR / path
        if not src.exists() or src.stat().st_size != size:
            print(f"  ! {path} incomplet ou absent, laissé en place")
            continue
        dest = REDDIT_DIR / f"{sub}_{kind}.jsonl.zst"
        if dest.exists():
            old = dest.with_name(dest.name + ".api-backup")
            dest.rename(old)
            print(f"  ancien {dest.name} gardé sous {old.name}")
        shutil.move(str(src), dest)
        print(f"  -> {dest.relative_to(KB_ROOT.parent)}")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["list", "fetch"])
    ap.add_argument("torrent", type=Path, help="fichier .torrent de l'archive")
    ap.add_argument("--subs", help="subs séparés par des virgules (défaut : kb/reddit-subs.txt)")
    ap.add_argument("--kinds", default="posts,comments", help="posts,comments (défaut : les deux)")
    args = ap.parse_args()

    kinds = [k.strip() for k in args.kinds.split(",") if k.strip()]
    for k in kinds:
        if k not in KIND_SUFFIX:
            sys.exit(f"kind inconnu : {k}")
    subs = [s.strip() for s in args.subs.split(",")] if args.subs else read_base_list()

    files = torrent_files(args.torrent)
    chosen, missing = select(files, subs, kinds)
    report(chosen, missing)
    if args.command == "fetch":
        print()
        cmd_fetch(args.torrent, chosen)


if __name__ == "__main__":
    main()
