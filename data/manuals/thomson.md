# Thomson — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Thomson Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `thomson_android_tv`
- **Model codes observed:** 43UC6306, 50FW5565
- **Official Manual / Guide:** [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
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

### Remote & Button Combos

- See CleanYourTV hardware note (thomson-40fg2s14w.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for thomson-40fg2s14w.

### Sources

- [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
- [THOMSON Manuals and Software / Downloads, Updates & Support](https://www.thomson.tv/pages/manuals-and-software)
- [Hard Reset THOMSON TV 43UC6306 - Manualzz](https://manualzz.com/doc/59623188/hard-reset-thomson-tv-43uc6306)
- [THOMSON 24HA2S13 MANUAL Pdf Download / ManualsLib](https://www.manualslib.com/manual/3290973/Thomson-24ha2s13.html)
- [Thomson TV User Manual Overview / PDF / Satellite Television ...](https://www.scribd.com/document/808900783/Thomson-2K-GTV-UM-13062024-EN)
