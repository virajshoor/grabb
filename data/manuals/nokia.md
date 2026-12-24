# Nokia — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Nokia Streaming Box 8000/8010

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `nokia_streaming_box`
- **Official Manual / Guide:** [Nokia_UM_Streaming_Box_8000_EN_03102023 - streamview.com](https://streamview.com/wp-content/uploads/2026/03/nokia_um_streaming_box_8000_en_04102023.pdf)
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

- [Nokia_UM_Streaming_Box_8000_EN_03102023 - streamview.com](https://streamview.com/wp-content/uploads/2026/03/nokia_um_streaming_box_8000_en_04102023.pdf)
- [Nokia Streaming Box 8000 Android TV User Manual](https://manuals.plus/asin/B08QZZZF9W.pdf)
- [Nokia_UM_Streaming_Box_8000_EN_26.04.2021.indd](https://assets.ctfassets.net/wcfotm6rrl7u/3cjaurCbkuXywuOD7KSuD4/6350af15d5faa86f417bb7588b41bffe/Nokia_Streaming_Box_8000_EN_manual.pdf)
- [NOKIA STREAMING BOX 8000 USER MANUAL](https://data2.manualslib.com/cpdf/42/209/20828/54f7b7.pdf)
- [Streaming Box 8010 4K UHD - Android TV Guide](https://www.androidtv-guide.com/wp-content/uploads/2023/09/Nokia_UM_Streaming_Box_8010_EN_11072022.pdf)
