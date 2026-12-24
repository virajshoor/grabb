# Anker — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Anker Nebula Projector

- **Category:** TV | **Platform:** `android_tv` | **Scope:** `anker_nebula_android_tv`
- **Official Manual / Guide:** [Anker Nebula Capsule II User Manual - iFixit](https://www.ifixit.com/Document/pIrwgUvIEaKGSmgr/Anker-Nebula-Capsule-II-User-Manual.pdf)
- **Support Page:** [https://www.projectorcentral.com/pdf/pdf_handler.cfm?file=projector_manual_10721.pdf](https://www.projectorcentral.com/pdf/pdf_handler.cfm?file=projector_manual_10721.pdf)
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

- [Anker Nebula Capsule II User Manual - iFixit](https://www.ifixit.com/Document/pIrwgUvIEaKGSmgr/Anker-Nebula-Capsule-II-User-Manual.pdf)
- [Mars II - ProjectorCentral.com](https://www.projectorcentral.com/pdf/pdf_handler.cfm?file=projector_manual_10721.pdf)
- [Nebula Manuals & User Guides - Manuals+](https://manuals.plus/category/anker-nebula)
- [Anker Projector User Manuals Download / ManualsLib](https://www.manualslib.com/brand/anker/projector.html)
- [ANKER NEBULA CAPSULE 3 LASER USER MANUAL Pdf Download](https://www.manualslib.com/manual/4005043/Anker-Nebula-Capsule-3-Laser.html)
