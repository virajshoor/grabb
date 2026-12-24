# Nvidia — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## NVIDIA Shield TV

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `nvidia_shield_tv`
- **Official Manual / Guide:** [SHIELD TV User Guide - NVIDIA](https://www.nvidia.com/en-us/shield/support/shield-tv/)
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

- [SHIELD TV User Guide - NVIDIA](https://www.nvidia.com/en-us/shield/support/shield-tv/)
- [Nvidia](https://developer.download.nvidia.com/assets/gameworks/downloads/regular/howtoflash/HowTO-Flash-Recovery-Image.txt)
- [developer.download.nvidia.com](https://developer.download.nvidia.com/mobile/shield/ROM/SHIELD_ATV/Upgrade-2.0/HowTo-Flash-Recovery-Image.txt)
- [NVIDIA Developer](https://developer.nvidia.com/downloads/how-flash-recovery-image)
- [SHIELD TV User Guide - NVIDIA](https://nvidia.custhelp.com/app/answers/detail/a_id/4363/~/shield-tv-user-guide) (2024-11-01)
