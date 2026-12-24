# Homatics — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Homatics Box R 4K Plus

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `homatics_box_r_4k_plus`
- **Official Manual / Guide:** [3301-ML0259-PP0A-说明书-V1 - AB-COM s.r.o.](https://images.abcom.tv/marketing/Manual/Homatics-Box-R-4K-plus-EN.pdf)
- **Support Page:** [https://is.manuals.plus/category/homatics](https://is.manuals.plus/category/homatics)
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

- Physical reset pinhole/button referenced on device chassis.
- See CleanYourTV hardware note (homatics-box-r-4k-plus.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for homatics-box-r-4k-plus.

### Sources

- [3301-ML0259-PP0A-说明书-V1 - AB-COM s.r.o.](https://images.abcom.tv/marketing/Manual/Homatics-Box-R-4K-plus-EN.pdf)
- [Homatics Manuals & User Guides - Manuals+](https://is.manuals.plus/category/homatics)
- [Homatics Box R 4K Plus Android TV Box User Manual](https://manuals.plus/ae/1005007030699760)
- [HOMATICS Box R 4K Plus Android TV Box User Manual](https://manuals.plus/ae/3256811501594682)
- [HOMATICS Box R 4K Plus Quick Guide - manualzz](https://manualzz.com/doc/74385000/homatics-box-r-4k-plus-google-certified-premium-android-t...)
