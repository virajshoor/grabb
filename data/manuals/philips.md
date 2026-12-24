# Philips — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Philips Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `philips_android_tv`
- **Model codes observed:** 55PUL7552, 50PFL7956T, 32PDL7906M, 42PDL7906M
- **Official Manual / Guide:** [7 series User manual - Philips](https://www.documents.philips.com/assets/20230824/28204655f9c74ceea09db068004c5a25.pdf)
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

- See CleanYourTV hardware note (philips-50puf7099-t3.md) for remote key handling details.
- See CleanYourTV hardware note (philips-50puh8215-96.md) for remote key handling details.
- See CleanYourTV hardware note (philips-55puk7100.md) for remote key handling details.

### Known Quirks

- Some firmware builds expose ADB over USB debugging rather than a separate network toggle.
- CleanYourTV documents recovery/boot precautions for philips-65oled856.

### Sources

- [7 series User manual - Philips](https://www.documents.philips.com/assets/20230824/28204655f9c74ceea09db068004c5a25.pdf)
- [User Manual - Philips](https://www.documents.philips.com/assets/20230301/32971da6f77a43c08aadafb8012bc478.pdf) (2023-03-01)
- [User Manual - Philips](https://www.documents.philips.com/assets/20230630/b435b8b13edd40eeab4eb0310097c6f0.pdf) (2023-06-30)
- [Google TV - Philips](https://www.usa.philips.com/c-p/55PUL7552_F7/google-tv-7000-series-4k-ultra-hd-led-google-tv/support)
- [Where can I find the Philips TV User manual? / Philips](https://www.usa.philips.com/c-t/XC000009803/where-can-i-find-the-philips-tv-user-manual)
