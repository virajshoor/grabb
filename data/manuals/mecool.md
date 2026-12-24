# Mecool — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Mecool KM2 / KM2 Plus

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `mecool_km2`
- **Official Manual / Guide:** [MECOOL KM2 Plus Android TV Box User Manual](https://manuals.plus/asin/B0B73R4V53)
- **Support Page:** [https://manuals.plus/asin/B0BKQ1C2QH](https://manuals.plus/asin/B0BKQ1C2QH)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > System (or Device Preferences) > About.
2. Select Build (or Android TV OS build) 7 times until Developer options are unlocked.
3. Return to Settings > System > Developer options and enable USB debugging or Network/ADB debugging.
4. Connect over Wi-Fi (`adb connect <tv-ip>:5555`) or USB and accept the on-screen RSA prompt; disable ADB when finished.

### Factory Reset

1. Software reset: Settings > System (or Device Preferences) > About > Reset > Factory data reset.
2. Before resetting, save installed packages (`adb shell pm list packages > packages_backup.txt`) if ADB still responds.

### Recovery / Fastboot / Hardware Reset

1. Unplug power, hold the physical Power (or Reset pinhole) button on the TV/box, and reconnect power until the Recovery screen appears.
2. Exact button combos vary by chassis — consult the linked official OEM manual below before attempting recovery.

### Sources

- [MECOOL KM2 Plus Android TV Box User Manual](https://manuals.plus/asin/B0B73R4V53)
- [MECOOL KM2 Plus Android TV Box User Manual](https://manuals.plus/asin/B0BKQ1C2QH)
- [Mecool KM2 Reset Button: How to Factory Reset in 2026](https://www.accio.com/business/mecool-km2-reset-button) (2026-12-12)
- [How to Locate and Use the Reset Button on the Mecool KM2 Plus ...](https://www.aliexpress.com/s/wiki-ssr/article/mecool-km2-plus-reset-button)
- [How to Locate and Use the Mecool KM2 Reset Button: A ...](https://www.aliexpress.com/s/wiki-ssr/article/mecool-km2-reset-button)
