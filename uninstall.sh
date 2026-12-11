#!/bin/bash
set -euo pipefail
[ "$(uname -s)" = Darwin ] || { echo "macOS only"; exit 1; }
dest="$HOME/Library/Application Support/Übersicht/widgets"
backup="$HOME/Library/Application Support/Maritime Antiquity/removed-$(date +%Y%m%d-%H%M%S)-$$"
for f in maritime-black-flag-clock.jsx maritime-black-flag-engine.jsx maritime-black-flag-lunar.jsx maritime-black-flag-weather.jsx; do
  if [ -f "$dest/$f" ] && [ ! -L "$dest/$f" ]; then
    mkdir -p "$backup"
    mv -n "$dest/$f" "$backup/$f"
    echo "Moved $f to $backup"
  fi
done
echo "Refresh Übersicht. Removed widgets are preserved in the backup."
