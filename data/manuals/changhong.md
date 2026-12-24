# Changhong — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Changhong / CHiQ AI PONT TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `changhong_android_tv`
- **Model codes observed:** 49D1000IS
- **Official Manual / Guide:** [Changhong User Manuals, Owner's Guides & Instructions – PDF ...](https://changhong.manymanuals.com/)
- **Support Page:** [https://manuals.plus/category/changhong](https://manuals.plus/category/changhong)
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

- See CleanYourTV hardware note (changhong-58d4p.md) for remote key handling details.
- See CleanYourTV hardware note (hyundai-ai-pont-co-osaka.md) for remote key handling details.
- See CleanYourTV hardware note (tuvio-tm55ufbcv5.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for hyundai-ai-pont-co-osaka.
- Some firmware builds expose ADB over USB debugging rather than a separate network toggle.

### Sources

- [Changhong User Manuals, Owner's Guides & Instructions – PDF ...](https://changhong.manymanuals.com/)
- [CHiQ Manuals & User Guides - Manuals+](https://manuals.plus/category/changhong)
- [Changhong Chiq Manuals & User Guides - Manuals+](https://manuals.plus/category/changhong-chiq)
- [CHiQ U65H10 65 Inch 4K UHD Smart Android LED TV User Manual](https://manualsfile.com/product/pau44539pr.html)
- [User Manual Download – CHiQ Australia](https://www.chiq.com.au/pages/user-manual-download)
