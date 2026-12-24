# Skyworth — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Skyworth / Coocaa Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `skyworth_android_tv`
- **Official Manual / Guide:** [User manuals - coocaa](https://coocaa.eu/support/downloads/user-manuals-1)
- **Support Page:** [https://www.skyworthphilippines.com/2026/07/coocaa-40s7g-android-tv-software-and.html](https://www.skyworthphilippines.com/2026/07/coocaa-40s7g-android-tv-software-and.html)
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

- See CleanYourTV hardware note (skyworth-hp4416-tvplus.md) for remote key handling details.
- See CleanYourTV hardware note (strong-leap-s3.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for skyworth-hp4416-tvplus.
- CleanYourTV documents recovery/boot precautions for strong-leap-s3.

### Sources

- [User manuals - coocaa](https://coocaa.eu/support/downloads/user-manuals-1)
- [Coocaa 40S7G Android TV Software and Firmware Update](https://www.skyworthphilippines.com/2026/07/coocaa-40s7g-android-tv-software-and.html) (2026-07-04)
- [Coocaa Manuals & User Guides - Manuals+](https://manuals.plus/category/coocaa)
- [SKYWORTH Manuals & User Guides - Manuals+](https://manuals.plus/category/skyworth)
- [Skyworth User Manuals Download / ManualsLib](https://www.manualslib.com/brand/skyworth/)
