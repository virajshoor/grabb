# Tivo — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## TiVo Stream 4K

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `tivo_stream_4k`
- **Official Manual / Guide:** [TiVo Stream 4K User Manual - URC Support](https://urcsupport.com/wp-content/uploads/2020/08/TiVo_Stream4k_manual.pdf)
- **Support Page:** [https://tivoidp.tivo.com/tivoCommunitySupport/s/article/Restart-or-Reset-System-Help-Menu](https://tivoidp.tivo.com/tivoCommunitySupport/s/article/Restart-or-Reset-System-Help-Menu)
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

- [Restart or Reset System/Help Menu - TiVo](https://tivoidp.tivo.com/tivoCommunitySupport/s/article/Restart-or-Reset-System-Help-Menu)
- [Troubleshooting Reboot Loop and Blank Screen Issues on ... - TiVo](https://tivoidp.tivo.com/tivoCommunitySupport/s/article/Troubleshooting-Erratic-Reboot-Loop-and-Blank-Screen-Issues-on-Your-TiVo-Stream-4K?language=en_US)
- [TiVo Stream 4K User Manual - URC Support](https://urcsupport.com/wp-content/uploads/2020/08/TiVo_Stream4k_manual.pdf)
- [TiVo Stream 4K User Manual](https://manuals.plus/m/053100bd10f99e412ca808b8c2e8e5bb32daade1cb51960ef70109db7130cc38)
- [TIVO STREAM OPERATOR'S MANUAL Pdf Download / ManualsLib](https://www.manualslib.com/manual/1467768/Tivo-Stream.html)
