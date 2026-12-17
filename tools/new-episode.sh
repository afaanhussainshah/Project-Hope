#!/usr/bin/env bash
# Usage: bash tools/new-episode.sh <slug> [base]
#   base: omit to start from template/, or name an episode folder (e.g. 2026-11-21-left-arm-pacers) to copy its build.
# Creates episodes/<YYYY-MM-DD>-<slug>/ ready for script.md.
set -euo pipefail
cd "$(dirname "$0")/.."
slug="${1:?usage: new-episode.sh <slug> [base]}"
date="$(date +%F)"
dir="episodes/$date-$slug"
[ -e "$dir" ] && { echo "$dir already exists"; exit 1; }
cp -r template "$dir"
if [ -n "${2:-}" ]; then
  base="episodes/$2"; [ -d "$base" ] || { echo "no episode $base"; exit 1; }
  cp "$base/index.html" "$dir/"
  [ -d "$base/js" ] && { rm -rf "$dir/js"; cp -r "$base/js" "$dir/"; }
  [ -d "$base/tools" ] && cp -r "$base/tools/." "$dir/tools/"
fi
for f in package.json meta.json post.json; do
  sed -i "s/__SLUG__/$slug/g; s/__DATE__/$(date -u +%FT%TZ)/g" "$dir/$f"
done
echo "Created $dir. Next: fill $dir/script.md, drop the voiceover at $dir/assets/voiceover.mp3"
