# Lg — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## LG webOS TV

- **Category:** TV | **Platform:** `webos` | **Scope:** `lg_webos_tv`
- **Official Manual / Guide:** [LG Developer](https://developer.lge.com/main/Intro.dev)
- **ADB / Debug Notes:** Standard TCP ADB port is 5555 (alternate port(s) observed on some firmware: 8008).

### Developer Options & Debugging

1. LG webOS TVs do not use Android ADB.
2. Create an LG Developer account and install the 'Developer Mode' app from the LG Content Store.
3. Sign in and toggle Dev Mode Status ON (reboot when prompted), then toggle Key Server ON.
4. Use webOS CLI (`ares-*`) or webOS Dev Manager; remember Developer Mode sessions expire unless renewed.

### Factory Reset

1. Software reset: Settings > General > System > Reset to Initial Settings (menu path varies slightly by webOS version).
2. Picture/sound calibrations and installed apps are wiped on reset.

### Recovery / Fastboot / Hardware Reset

1. LG webOS consumer sets have no Android-style Recovery menu; unplug for 60 seconds for hard power cycle or use LG Service/Support reset guidance.

### Remote & Button Combos

- See CleanYourTV hardware note (lg-webos.md) for remote key handling details.

### Sources

- [LG Developer](https://developer.lge.com/main/Intro.dev)
- [webOS TV Home / webOS TV Developer](https://webostv.developer.lge.com/)
- [App Testing with Developer Mode App / webOS TV Developer](https://webostv.developer.lge.com/develop/getting-started/developer-mode-app)
- [How to Reset Your LG TV to Factory Settings / LG USA Support](https://www.lg.com/us/support/help-library/how-to-reset-your-lg-tv-to-factory-settings--20155565123582) (2026-11-11)
- [LG TV - How to Reset My LG Smart TV / LG USA Support](https://www.lg.com/us/support/help-library/lg-tv-how-to-reset-my-lg-smart-tv--1441914092672) (2026-03-17)
