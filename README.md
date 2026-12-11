# Maritime Antiquity — Black Flag

> An old navigator's cabin meets the modern Mac.

![Black Flag privateer cabin](themes/black-flag/cabin.jpg)

**Status: v0.2 development prototype — original widgets tested on macOS; new instruments awaiting native testing.**

An original privateer-inspired desktop for macOS. Inspired by the artistic ambition of [Linux Antiquity](https://github.com/diinki/linux-antiquity), not a port. Original artwork and widgets, MIT licensed.

## Instruments aboard

- Captain's Chronometer: live local analog and digital time, date and UTC.
- Engine Room: CPU activity, battery charge, data-volume capacity and system-wide memory free percentage (as reported by memory_pressure, not physical RAM utilization).
- Black Flag: original compass-rose wallpaper and a charcoal, parchment, brass, oxblood and deep-ocean palette.

Clock, system gauges and approximate lunar phase work offline. The optional weather widget requests fixed Victoria, BC coordinates from Open-Meteo every 15 minutes; it displays modelled conditions, not onboard observations. No GPS, API key, sudo or SIP changes. Remove the weather widget from the active widget folder to disable network requests. Weather is not a navigation instrument.

## Installation (developer preview)

Requires macOS and [Übersicht](https://tracesof.net/uebersicht/). Install Übersicht from its official distribution, then launch it. The scripts use its default widget directory; if you configured a different folder, copy the four JSX files there manually instead.

```sh
git clone https://github.com/StormySailoryeg/maritime-antiquity.git
cd maritime-antiquity
bash install.sh --dry-run
bash install.sh
```

Inspect the installer first. It refuses to overwrite existing widget files. Refresh widgets in Übersicht. The wallpaper is not automatically applied: select themes/black-flag/cabin.jpg in macOS Wallpaper settings. The original SVG compass remains available.

## Rollback

```sh
bash uninstall.sh
```

This moves the four named widget files into a timestamped backup in Application Support instead of deleting them. Refresh Übersicht. Restore your previous wallpaper through macOS settings if you changed it.

## Roadmap

- [x] Black Flag palette and original wallpaper
- [x] Local clock and system monitoring prototype
- [ ] Test on Apple Silicon and current macOS; verify every gauge against native tools
- [ ] Refine typography, visual ornaments, layout and multi-monitor support
- [ ] Optional SketchyBar and AeroSpace integration
- [x] Weather deck with explicit stale-data indicators (native testing pending)
- [x] Approximate lunar almanac (native testing pending)
- [ ] Tide reference (not a navigation instrument)
- [ ] Privateer and Midnight Watch themes

No marine widget should be treated as a sole source of navigational or safety-critical information.

## Updating an existing installation

Run `git pull --ff-only`, `bash uninstall.sh`, `bash install.sh --dry-run`, then `bash install.sh` and refresh Übersicht. The uninstaller preserves existing widgets in a timestamped backup.
