# Benq — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## BenQ Projector (QS01/QS02)

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `benq_android_tv`
- **Official Manual / Guide:** [User Manual - BenQ](https://esupportdownload.benq.com/esupport/PROJECTOR/UserManual/QS01/QS01_UM_EN_200804163336.pdf)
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

- [User Manual - BenQ](https://esupportdownload.benq.com/esupport/PROJECTOR/UserManual/QS01/QS01_UM_EN_200804163336.pdf)
- [User Manual - BenQ](https://esupportdownload.benq.com/esupport/PROJECTOR/UserManual/QS02/QS02_UM_EN_230525105131.pdf)
- [QS01 User Manual / BenQ Singapore](https://www.benq.com/en-sg/support/downloads-faq/products/projector/benq-smart-home-projector-powered-by-android-tv/manual.html) (2020-08-04)
- [QS02 / Certified Android TV Dongle User Manual / BenQ US](https://www.benq.com/en-us/support/downloads-faq/products/projector/certified-android-tv-dongle-qs02/manual.html)
- [QS02 User Manual / BenQ Europe](https://www.benq.eu/en-eu/support/downloads-faq/products/accessory/certified-android-tv-dongle-qs02/manual.html)
