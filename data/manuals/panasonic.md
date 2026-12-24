# Panasonic — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Panasonic Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `panasonic_android_tv`
- **Model codes observed:** 55CX420, 65CX420, 39AS530, 50AS530, 55AS530, 60AS530, 40AS560, 55AS680, 32C400, 50CS540, 55CS540, 60CS540
- **Official Manual / Guide:** [How to reset the TV to the Factory default settings. - Panasonic](https://help.na.panasonic.com/answers/how-to-reset-the-tv-to-the-factory-default-settings/)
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

- [How to reset the TV to the Factory default settings. - Panasonic](https://help.na.panasonic.com/answers/how-to-reset-the-tv-to-the-factory-default-settings/)
- [Panasonic - Manuals](https://help.na.panasonic.com/manuals/?c=television)
- [User manuals / installation manuals - Panasonic](https://help.na.panasonic.com/user_manuals/)
- [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
- [Products Manuals - Panasonic](https://www.panasonic.com/in/support/products-manuals.html)
