# Oneplus — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## OnePlus (12 / 13 Series)

- **Category:** PHONE | **Platform:** `android_generic` | **Scope:** `oneplus_phone`
- **Official Manual / Guide:** [OP7T User Manual - OnePlus](https://service.oneplus.com/content/dam/support/user-manuals/common/OnePlus_7T_User_Manual_EN.pdf)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > About phone > Build number.
2. Tap Build number 7 times and enter your screen lock if prompted.
3. Open Settings > System > Developer options and enable USB debugging (or Wireless debugging).
4. Authorize your computer's RSA prompt and disable debugging after finishing.

### Factory Reset

1. Software reset: Settings > System > Reset options > Erase all data (factory reset).
2. Back up personal files and 2FA authenticators before resetting.

### Recovery / Fastboot / Hardware Reset

1. Power off completely, then hold Volume Down + Power to reach Fastboot/Bootloader mode.
2. Use volume keys to select Recovery mode and confirm with Power (on Pixel, hold Power + press Volume Up once at the No Command screen).

### Sources

- [OP7T User Manual - OnePlus](https://service.oneplus.com/content/dam/support/user-manuals/common/OnePlus_7T_User_Manual_EN.pdf)
- [OxygenOS 14.0 User Manual - OnePlus](https://service.oneplus.com/content/dam/support/user-manuals/common/OxygenOS_14.0_User_Manual.pdf)
- [Product Help - OnePlus (Global)](https://www.oneplus.com/global/support/product)
- [OnePlus / Notice](https://www.oneplus.com/support/manuals)
- [OnePlus / Notice](https://www.oneplus.com/us/support/user-manuals)

## OnePlus TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `oneplus_tv`
- **Official Manual / Guide:** [OnePlus User Manual](https://service.oneplus.com/global/user-manual-choose-site)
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

### Known Quirks

- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [OnePlus User Manual](https://service.oneplus.com/global/user-manual-choose-site)
- [how do i reset developer options to default? - OnePlus Community](https://community.oneplus.com/thread/489923)
- [Using Developer Options-Tools-Development tool-DevEco Studio (Windows/macOS Edition)-Coding and Debugging-Debugging Your](https://developer.huawei.com/consumer/en/doc/doccenter-deveco-studio/ide-developer-mode)
- [Using Developer Options-Developer Mode-Debugging Your App-Coding and Debugging-DevEco Studio (Windows/macOS Edition)](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/ide-developer-mode)
- [Hard Reset OnePlus TV TV 55 Q1 Pro - manualzz](https://manualzz.com/doc/59621957/hard-reset-oneplus-tv-tv-55-q1-pro)
