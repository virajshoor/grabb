# Google — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Google Pixel (8 / 9 Series)

- **Category:** PHONE | **Platform:** `android_generic` | **Scope:** `google_pixel`
- **Official Manual / Guide:** [Reset your Pixel phone manually with Fastboot mode](https://support.google.com/pixelphone/answer/16493042?hl=en)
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

### Known Quirks

- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [Reset your Pixel phone manually with Fastboot mode](https://support.google.com/pixelphone/answer/16493042?hl=en)
- [How to Enable Developer Options on Android & Pixels (6 Secret ...](https://support.google.com/android/community-guide/273205728/how-to-enable-developer-options-on-android-pixels-6-secret-android-tips?hl=en) (2024-05-07)
- [Factory images for Google Pixel / Android Developers](https://developer.android.com/about/versions/16/download)
- [Factory images for Google Pixel / Android Developers](https://developer.android.com/about/versions/16/qpr2/download)
- [Factory images for Google Pixel / Android Developers](https://developer.android.com/about/versions/16/qpr3/download)

## Android TV (Platform Guide)

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `android_tv`
- **Official Manual / Guide:** [How to Enable Developer Options on Android TV & Google TV](https://anexplorer.io/devmode/android/tv)
- **Support Page:** [https://cleanyourtv.tools/tutorials/developer-options/](https://cleanyourtv.tools/tutorials/developer-options/)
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

- Wireless debugging / pairing code flow documented alongside standard USB debugging.
- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [How to Enable Developer Options on Android TV & Google TV](https://anexplorer.io/devmode/android/tv) (2026-12-01)
- [Enable Developer Options on Android TV: Turn On ADB Debugging](https://cleanyourtv.tools/tutorials/developer-options/)
- [Configure on-device developer options / Android Studio / Android Developers](https://developer.android.com/studio/debug/dev-options)
- [Android Debug Bridge (adb) / Android Studio / Android Developers](https://developer.android.com/tools/adb) (2026-12-15)
- [Create and run a TV app / Android TV / Android Developers](https://developer.android.com/training/tv/get-started/create)

## Chromecast with Google TV

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `chromecast_google_tv`
- **Official Manual / Guide:** [Factory reset your Chromecast or Google TV Streamer Voice ...](https://support.google.com/chromecast/answer/10070837?hl=en)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > System > About > Android TV OS build.
2. Press Select 7 times to enable Developer options.
3. Open Settings > System > Developer options and turn on USB debugging (and Wireless debugging if available).
4. Authorize the ADB prompt on the TV screen; turn debugging back off after completing changes.

### Factory Reset

1. Software reset: Settings > System > About > Reset > Factory data reset.
2. If stuck in a launcher loop, try re-enabling the stock launcher via ADB before resetting.

### Recovery / Fastboot / Hardware Reset

1. Chromecast/Streamer: hold the physical button on the device until the LED changes/blinks to initiate factory reset.
2. TV sets (TCL/Sony/Hisense): unplug power, hold the rear/bottom physical button while plugging back in — see OEM link for exact timing.

### Sources

- [Factory reset your Chromecast or Google TV Streamer Voice ...](https://support.google.com/chromecast/answer/10070837?hl=en)
- [Troubleshoot Android recovery screen - Streaming Help](https://support.google.com/chromecast/answer/10308005?hl=en)
- [Troubleshoot Android recovery screen - Streaming Help](https://support.google.com/chromecast/answer/10308005?hl=en-IN)
- [How to factory reset your Chromecast or Google TV Streamer](https://support.google.com/chromecast/answer/6254654?hl=en&co=GENIE.Platform=Android)
- [How to factory reset your Chromecast - Google Help](https://support.google.com/chromecast/answer/6254654?hl=en-IN&co=GENIE.Platform%3DAndroid)

## Google TV (Platform Guide)

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `google_tv`
- **Official Manual / Guide:** [A Comprehensive Guide to Enabling and Using the Android Debug ...](https://allaboutchromecast.com/using-adb-on-google-tv-streamer/)
- **Support Page:** [https://anexplorer.io/devmode/android/tv](https://anexplorer.io/devmode/android/tv)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > System > About > Android TV OS build.
2. Press Select 7 times to enable Developer options.
3. Open Settings > System > Developer options and turn on USB debugging (and Wireless debugging if available).
4. Authorize the ADB prompt on the TV screen; turn debugging back off after completing changes.

### Factory Reset

1. Software reset: Settings > System > About > Reset > Factory data reset.
2. If stuck in a launcher loop, try re-enabling the stock launcher via ADB before resetting.

### Recovery / Fastboot / Hardware Reset

1. Chromecast/Streamer: hold the physical button on the device until the LED changes/blinks to initiate factory reset.
2. TV sets (TCL/Sony/Hisense): unplug power, hold the rear/bottom physical button while plugging back in — see OEM link for exact timing.

### Known Quirks

- Wireless debugging / pairing code flow documented alongside standard USB debugging.

### Sources

- [A Comprehensive Guide to Enabling and Using the Android Debug ...](https://allaboutchromecast.com/using-adb-on-google-tv-streamer/) (2025-08-27)
- [How to Enable Developer Options on Android TV & Google TV](https://anexplorer.io/devmode/android/tv) (2026-12-01)
- [ADB debugging on Googlebook / Adaptive Apps / Android Developers](https://developer.android.com/develop/adaptive-apps/guides/googlebook/adb-debugging)
- [Configure on-device developer options / Android Studio / Android Developers](https://developer.android.com/studio/debug/dev-options)
- [Create and run a TV app / Android TV / Android Developers](https://developer.android.com/training/tv/get-started/create)

## Google TV Streamer 4K

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `google_tv_streamer_4k`
- **Official Manual / Guide:** [Troubleshoot Android recovery screen - Streaming Help](https://support.google.com/chromecast/answer/10308005?hl=en-CA)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > System > About > Android TV OS build.
2. Press Select 7 times to enable Developer options.
3. Open Settings > System > Developer options and turn on USB debugging (and Wireless debugging if available).
4. Authorize the ADB prompt on the TV screen; turn debugging back off after completing changes.

### Factory Reset

1. Software reset: Settings > System > About > Reset > Factory data reset.
2. If stuck in a launcher loop, try re-enabling the stock launcher via ADB before resetting.

### Recovery / Fastboot / Hardware Reset

1. Chromecast/Streamer: hold the physical button on the device until the LED changes/blinks to initiate factory reset.
2. TV sets (TCL/Sony/Hisense): unplug power, hold the rear/bottom physical button while plugging back in — see OEM link for exact timing.

### Sources

- [Troubleshoot Android recovery screen - Streaming Help](https://support.google.com/chromecast/answer/10308005?hl=en-CA)
- [How to factory reset your Chromecast or Google TV Streamer](https://support.google.com/chromecast/answer/6254654?hl=en&co=GENIE.Platform=Android)
- [Meet Google TV Streamer (4K) - Google TV Help](https://support.google.com/googletv/answer/15273676?hl=en)
- [Google TV Help](https://support.google.com/googletv/googletv?hl=en)
- [Streaming Help - Google Help](https://www.support.google.com/chromecast/googletvstreamer?hl=en)
