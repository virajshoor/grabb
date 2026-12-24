# Jvc — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## JVC Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `jvc_android_tv`
- **Model codes observed:** 32CA120, 40C590, 55EC3508, 43C888, 36F802, 32S565, 32X667, 55C760, 36D304, 43VF5305, 50VD3300S, 32VDH5400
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

### Sources

- [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
- [JVC download section for instruction manuals, software ...](https://uk.jvc.com/support/manuals/)
- [JVC Google TV Instruction Manual: Setup, Operation ...](https://manuals.plus/m/634e067f3b77be33666344ec1892ea6bd4b7b34a7c8d9eb4f09fee021d00464d)
- [JVC Android TV Instruction Manual: Setup, Features, and ...](https://manuals.plus/m/80a064e7c2161074a01a9385c02ac298acd9ab0d96d90cbde08a7ecc16f81a9c)
- [PDF Manual JVC ANDROID TV - ManualsFile](https://manualsfile.com/sub/jvc-android-tv/)
