# Vu — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Vu Smart TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `vu_android_tv`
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
- [How to factory reset your Chromecast or Google TV Streamer](https://support.google.com/chromecast/answer/6254654?hl=en&co=GENIE.Platform=Android)
- [VU Smart Tv User Manuals Download / ManualsLib](https://www.manualslib.com/brand/vu/smart-tv.html)
- [How to restore Android TV or Google TV to factory settings ...](https://en.androidayuda.com/android/Tutorials/complete-guide-to-restore-your-android-tv-or-google-tv-to-factory-state/)
- [How to factory reset your Android TV](https://www.androidpolice.com/android-tv-factory-reset/) (2024-05-12)
