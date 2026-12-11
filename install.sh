#!/bin/bash
set -euo pipefail
[ "$(uname -s)" = Darwin ] || { echo "macOS only"; exit 1; }
root="$(cd "$(dirname "$0")" && pwd)"
dest="$HOME/Library/Application Support/Übersicht/widgets"
files=(maritime-black-flag-clock.jsx maritime-black-flag-engine.jsx maritime-black-flag-lunar.jsx maritime-black-flag-weather.jsx)
for f in "${files[@]}"; do
  [ -f "$root/widgets/$f" ] || { echo "Missing source: $f"; exit 1; }
  [ ! -e "$dest/$f" ] && [ ! -L "$dest/$f" ] || { echo "Refusing to overwrite $dest/$f"; exit 1; }
done
if [ "${1:-}" = "--dry-run" ]; then
  printf 'Would install in %s\n' "$dest"
  printf '  %s\n' "${files[@]}"
  exit 0
fi
[ "$#" -eq 0 ] || { echo "Usage: bash install.sh [--dry-run]"; exit 1; }
mkdir -p "$dest"
for f in "${files[@]}"; do
  (set -o noclobber; cat "$root/widgets/$f" > "$dest/$f")
done
echo "Black Flag widgets installed. Open Übersicht and refresh widgets."
