# Acer — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Acer Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `acer_android_tv`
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

- Fastboot/Bootloader combo referenced: Volume Down + Power/Side button.
- See CleanYourTV hardware note (acer-ar55ar2851udfl.md) for remote key handling details.
- See CleanYourTV hardware note (acerpure-dac41f.md) for remote key handling details.
- See CleanYourTV hardware note (coop-cotv-0001.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for acer-r4g.
- CleanYourTV documents recovery/boot precautions for acerpure-dac41f.
- CleanYourTV documents recovery/boot precautions for coop-cotv-0001.

### Sources

- [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
- [Acer smart tv AR55UDGGR2851AD after booting up showing google ...](https://community.acer.com/en/discussion/742317/acer-smart-tv-ar55udggr2851ad-after-booting-up-showing-google-tv-just-turns-black-screen) (2026-09-07)
- [How to Enable Developer Options on Android TV & Google TV](https://anexplorer.io/devmode/android/tv) (2026-12-01)
- [How to restore Android TV or Google TV to factory settings ...](https://en.androidayuda.com/android/Tutorials/complete-guide-to-restore-your-android-tv-or-google-tv-to-factory-state/)
- [Google TV Developer Options: ADB Guide (2026)](https://tecnoyfoto.com/en/enable-developer-options-google-tv-guide) (2026-08-02)
