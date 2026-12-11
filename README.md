# Maritime Antiquity — Black Flag

> An old navigator's cabin meets the modern Mac.

![Black Flag original wallpaper](themes/black-flag/wallpaper.svg)

**Status: v0.1 development prototype — awaiting native macOS testing.**

An original privateer-inspired desktop for macOS. Inspired by the artistic ambition of [Linux Antiquity](https://github.com/diinki/linux-antiquity), not a port. Original artwork and widgets, MIT licensed.

## Instruments aboard

- Captain's Chronometer: live local analog and digital time, date and UTC.
- Engine Room: CPU activity, battery charge, data-volume capacity and system-wide memory free percentage (as reported by memory_pressure, not physical RAM utilization).
- Black Flag: original compass-rose wallpaper and a charcoal, parchment, brass, oxblood and deep-ocean palette.

Everything in this prototype works without Internet access once installed. No telemetry, credentials, sudo, or SIP changes.

## Installation (developer preview)

Requires macOS and [Übersicht](https://tracesof.net/uebersicht/). Install Übersicht from its official distribution, then launch it. The scripts use its default widget directory; if you configured a different folder, copy the two JSX files there manually instead.

```sh
git clone https://github.com/StormySailoryeg/maritime-antiquity.git
cd maritime-antiquity
bash install.sh --dry-run
bash install.sh
```

Inspect the installer first. It refuses to overwrite existing widget files. Refresh widgets in Übersicht. The wallpaper is not automatically applied: export the SVG to PNG with a trusted graphics application, then select that PNG in macOS Wallpaper settings.

## Rollback

```sh
bash uninstall.sh
```

This moves the two named widget files into a timestamped backup in Application Support instead of deleting them. Refresh Übersicht. Restore your previous wallpaper through macOS settings if you changed it.

## Roadmap

- [x] Black Flag palette and original wallpaper
- [x] Local clock and system monitoring prototype
- [ ] Test on Apple Silicon and current macOS; verify every gauge against native tools
- [ ] Refine typography, visual ornaments, layout and multi-monitor support
- [ ] Optional SketchyBar and AeroSpace integration
- [ ] Weather deck with explicit stale-data indicators
- [ ] Celestial almanac and tide reference (not a navigation instrument)
- [ ] Privateer and Midnight Watch themes

No marine widget should be treated as a sole source of navigational or safety-critical information.
