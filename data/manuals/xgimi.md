# Xgimi — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## XGIMI Projector

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `xgimi_android_tv`
- **Official Manual / Guide:** [Product Support - XGIMI Official Store Global](https://global.xgimi.com/pages/product-support)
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

- See CleanYourTV hardware note (xgimi-h1.md) for remote key handling details.
- See CleanYourTV hardware note (xgimi-mogo-pro-android9.md) for remote key handling details.
- See CleanYourTV hardware note (xgimi-xr13a.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for xgimi-xr13a.

### Sources

- [Product Support - XGIMI Official Store Global](https://global.xgimi.com/pages/product-support)
- [Support Center / XGIMI Customer Care](https://us.xgimi.com/pages/support-center)
- [MoGo Support - XGIMI Official Store AU](https://au.xgimi.com/pages/mogo-support)
- [MoGo Support - ca.xgimi.com](https://ca.xgimi.com/pages/mogo-support)
- [MoGo Support - XGIMI Official Store EU](https://eu.xgimi.com/pages/mogo-support)
