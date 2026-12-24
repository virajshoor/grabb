# Sharp — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Sharp AQUOS Android TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `sharp_android_tv`
- **Model codes observed:** 43LB371U, 50LB371U
- **Official Manual / Guide:** [01_EM Hseries_EN_r5 - Sharp Global](https://global.sharp/restricted/support/aquos/emanual/asia/pdf/hl/android14/eng/hl_eng.pdf)
- **Support Page:** [https://support.sharpusa.com/s/article/Factory-Reset](https://support.sharpusa.com/s/article/Factory-Reset)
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

- See CleanYourTV hardware note (sharp-aquos-4t-c70cn1.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for sharp-32fi4ea.

### Sources

- [Factory Reset - support.sharpusa.com](https://support.sharpusa.com/s/article/Factory-Reset)
- [01_EM Hseries_EN_r5 - Sharp Global](https://global.sharp/restricted/support/aquos/emanual/asia/pdf/hl/android14/eng/hl_eng.pdf)
- [How to reset a Sharp TV: Roku TV, AQUOS and Google TV - cv.cm](https://cv.cm/en/manuals/sharp-tv-reset/) (2026-11-28)
- [Sharp Corporation - Sharp Global](https://global.sharp/support/download.html)
- [SHARP AQUOS Google TV User Manual - Setup, Features, and ...](https://manuals.plus/m/41228876b63b819ee3be9ecfa0f657b6a7713fad2716b98d51d6c644d646f347)
