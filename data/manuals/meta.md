# Meta — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Meta Quest (2 / 3 / Horizon OS)

- **Category:** VR_HANDHELD | **Platform:** `quest_os` | **Scope:** `meta_quest`
- **Official Manual / Guide:** [Fix a problem / Quest Help / Meta](https://www.meta.com/help/quest/1183817963927117/)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Enable Developer Mode in the Meta Horizon mobile app under Menu > Devices > Headset Settings > Developer Mode (requires a registered Meta developer org).
2. Connect the headset to your computer via USB-C and accept the 'Allow USB debugging' prompt inside the headset.
3. Always keep a backup of enabled packages before disabling any `com.oculus.*` or `com.meta.*` service.

### Factory Reset

1. Software reset: Meta Horizon phone app > Devices > Headset Settings > Advanced Settings > Factory Reset.
2. Cloud-saved games sync automatically, but local recordings/sideloaded files are erased.

### Recovery / Fastboot / Hardware Reset

1. Power off completely, then hold Power + Volume Down until the USB Update Mode boot menu appears; use Volume keys to select Factory Reset or Boot Device.

### Sources

- [Fix a problem / Quest Help / Meta](https://www.meta.com/help/quest/1183817963927117/)
- [Test your app on your device / Meta Horizon OS Developers](https://developers.meta.com/horizon/documentation/android-apps/enable-developer-mode/) (2026-10-28)
- [Meta Quest Help Center / Meta Help Center / Meta](https://www.meta.com/help/quest/)
- [How to factory reset your Meta Quest](https://www.meta.com/help/quest/149134797159340/)
- [Change the device owner on Meta Quest / Quest Help / Meta](https://www.meta.com/help/quest/186776216593082/)
