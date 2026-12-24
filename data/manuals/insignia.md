# Insignia — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Insignia Fire TV

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `insignia_fire_tv`
- **Model codes observed:** NS-50DF710NA21, NS-43DF710NA21, NS-55DF710NA21, NS-39DR510NA17
- **Official Manual / Guide:** [LED TV User Guide - Forest River Inc.](https://forestriverinc.com/files/Component-Manuals/Television/Insignia%20-%20Television%20Model%20All%20Fire%20TV%20Editions%20User%20Guide.pdf)
- **Support Page:** [https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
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
- See CleanYourTV hardware note (insignia-ns55f301na22-aftdct31.md) for remote key handling details.

### Sources

- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [LED TV User Guide - Forest River Inc.](https://forestriverinc.com/files/Component-Manuals/Television/Insignia%20-%20Television%20Model%20All%20Fire%20TV%20Editions%20User%20Guide.pdf)
- [How to reset an Insignia TV: Fire TV and Roku TV models](https://cv.cm/en/manuals/insignia-tv-reset/) (2026-11-28)
- [Insignia Fire TV Edition user manual PDF, specs & support](https://mans.io/item/insignia/fire-tv-edition)
- [INSIGNIA NS-50DF710NA21 USER MANUAL Pdf Download / ManualsLib](https://www.manualslib.com/manual/2113611/Insignia-Ns-50df710na21.html)
