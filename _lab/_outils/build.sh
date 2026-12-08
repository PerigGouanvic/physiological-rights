#!/usr/bin/env bash
# Builds PDF and Word versions of every _lab/*/article-*.md into _lab/_build/
# Usage: bash _lab/_outils/build.sh   (from the repository root)
set -euo pipefail
LAB="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$LAB/_build"
CHROME="${CHROME:-google-chrome}"
CSS="$LAB/_outils/article.css"
rm -rf "$OUT"; mkdir -p "$OUT"
shopt -s nullglob
for md in "$LAB"/[0-9]*/article-*.md; do
  dir="$(dirname "$md")"; topic="$(basename "$dir")"; name="$(basename "$md" .md)"
  base="$OUT/${topic}_${name}"
  title="$(grep -m1 '^# ' "$md" | sed 's/^# //')"
  (cd "$dir" && pandoc "$md" -o "$base.docx" --resource-path="$dir")
  (cd "$dir" && pandoc "$md" -s --embed-resources --css "$CSS" --metadata title="$title" -o "$base.html")
  "$CHROME" --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$base.pdf" "file://$base.html" >/dev/null 2>&1
  rm -f "$base.html"
  for f in "$dir"/figure/*.png "$dir"/figure/*.pdf; do cp "$f" "$OUT/${topic}_$(basename "$f")"; done
  echo "built $topic/$name"
done
(cd "$LAB/.." && zip -qr "$OUT/lab-complet.zip" _lab -x '_lab/_build/*')
ls -la "$OUT"
