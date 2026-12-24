# Haier — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Haier Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `haier_android_tv`
- **Model codes observed:** 65UF2505, 55D3550, 32E2000, 13D204MR
- **Official Manual / Guide:** [Home » Haier » Haier H43Q80FUX Television Smart Google TV ...](https://manuals.plus/haier/h43q80fux-television-smart-google-tv-manual.pdf)
- **Support Page:** [https://support.google.com/googletv/answer/12360626?hl=en](https://support.google.com/googletv/answer/12360626?hl=en)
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

- See CleanYourTV hardware note (haier-hra962x2-ali6g-cn.md) for remote key handling details.
- See CleanYourTV hardware note (haier-m638-mooka-ud-yunos44.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for haier-haieratvt31dvb-daan.
- CleanYourTV documents recovery/boot precautions for haier-hra962x2-ali6g-cn.

### Sources

- [Fix an unresponsive Google TV device](https://support.google.com/googletv/answer/12360626?hl=en)
- [Home » Haier » Haier H43Q80FUX Television Smart Google TV ...](https://manuals.plus/haier/h43q80fux-television-smart-google-tv-manual.pdf)
- [Haier H43Q80FUX Television Smart Google TV User Manual](https://manuals.plus/haier/h43q80fux-television-smart-google-tv-manual) (2025-08-12)
- [Haier Tv User Manuals Download / ManualsLib](https://www.manualslib.com/brand/haier/tv.html)
- [HAIER GOOGLE SERIES USER MANUAL Pdf Download / ManualsLib](https://www.manualslib.com/manual/3670240/Haier-Google-Series.html)
