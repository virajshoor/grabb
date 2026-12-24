# Wearos — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Wear OS Smartwatch (Galaxy Watch / Pixel Watch)

- **Category:** WEARABLE | **Platform:** `wear_os` | **Scope:** `wear_os_smartwatch`
- **Official Manual / Guide:** [Connect Galaxy Watch with Android Studio - Samsung Developer](https://developer.samsung.com/health/sensor/guide/connect-watch.html)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. On the watch, open Settings > About watch > Software information and tap Software version / Build number 7 times.
2. Open Settings > Developer options and enable ADB debugging + Wireless debugging (pair with `adb pair <ip>:<pair-port>` then `adb connect <ip>:<port>`).
3. Always disable ADB & Wireless debugging immediately afterward to prevent severe watch battery drain.

### Factory Reset

1. Software reset: Settings > General (or System) > Reset / Disconnect & reset.
2. Back up watch settings in the Galaxy Wearable / Watch companion app before resetting.

### Recovery / Fastboot / Hardware Reset

1. Galaxy Watch: hold both Home (Power) + Back buttons until 'Rebooting' appears, then quickly press Home repeatedly to open the Reboot Mode menu and choose Recovery.
2. Pixel Watch: hold Crown + Side button to reach Fastboot, then select Recovery mode.

### Known Quirks

- Wireless debugging / pairing code flow documented alongside standard USB debugging.
- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [Connect Galaxy Watch with Android Studio - Samsung Developer](https://developer.samsung.com/health/sensor/guide/connect-watch.html)
- [Device Setting - Samsung Developer](https://developer.samsung.com/health/sensor/guide/device-settings.html)
- [Pixel Watch boot loop even after wipe data - Google Help](https://support.google.com/googlepixelwatch/thread/235367582/pixel-watch-boot-loop-even-after-wipe-data?hl=en) (2023-09-17)
- [Samsung Smart watch is stuck in a boot loop](https://www.samsung.com/us/support/troubleshoot/TSG10007068/)
- [How to Enable Developer Options on Wear OS & Galaxy Watch](https://anexplorer.io/devmode/android/watch) (2026-12-01)
