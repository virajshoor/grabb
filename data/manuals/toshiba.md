# Toshiba — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Toshiba Fire TV

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `toshiba_fire_tv`
- **Official Manual / Guide:** [Amazon Fire TV Quick Start Guides and User Manuals](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > My Fire TV > About.
2. Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.
3. Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.
4. Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.

### Factory Reset

1. Software reset: Settings > My Fire TV > Reset to Factory Defaults.
2. Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.
2. OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.

### Remote & Button Combos

- Cold-boot hardware reset: hold physical Power button while reconnecting AC power.

### Sources

- [Amazon Fire TV Quick Start Guides and User Manuals](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)
- [How Can I Restore a Fire TV in Recovery Mode? - TCL](https://support.tcl.com/en_CA/troubleshooting-ca/how-can-i-restore-a-fire-tv-in-recovery-mode)
- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [How to reset a Toshiba TV: Fire TV, VIDAA and Android TV](https://cv.cm/en/manuals/toshiba-tv-reset/) (2026-11-28)
- [Toshiba FireTV Edition LED TV User Manual / Manualzz](https://manualzz.com/doc/57134940/toshiba-firetv-edition-led-tv-user-manual)
