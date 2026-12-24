# Vizio — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Vizio SmartCast TV

- **Category:** TV | **Platform:** `smartcast` | **Scope:** `vizio_smartcast_tv`
- **Official Manual / Guide:** [User Manual Search - VIZIO Support](https://support.vizio.com/s/user-manual-search?language=en_US)
- **ADB / Debug Notes:** No Android ADB on this platform — see Developer Mode / Privacy steps above.

### Developer Options & Debugging

1. Vizio SmartCast TVs do not expose Android ADB.
2. Disable Viewing Data (ACR) under Menu > System > Reset & Admin > Viewing Data (turn Off).
3. For network-level ad/telemetry blocking, use DNS filtering (Pi-hole / NextDNS) on your router rather than modifying TV firmware.

### Factory Reset

1. Software reset: Menu > System > Reset & Admin > Reset to Factory Settings.
2. Hardware reset (many Vizio sets): hold Input + Volume Down on the TV chassis for 10–15 seconds, then hold Input for 5 seconds.

### Recovery / Fastboot / Hardware Reset

1. Unplug power, hold the TV's physical Power button for 10 seconds to drain capacitors, then reconnect power.

### Sources

- [User Manual Search - VIZIO Support](https://support.vizio.com/s/user-manual-search?language=en_US)
- [How to turn Viewing Data On, Off, or Delete - VIZIO Support](https://support.vizio.com/s/article/How-to-Turn-Off-Viewing-Data-Video-ACR-on-VIZIO-TVs)
- [How to turn Viewing Data On, Off, or Delete - VIZIO Support](https://support.vizio.com/s/article/Smart-Interactivity-Broadcast-Interactivity-FAQ-How-to-turn-Smart-Interactivity-Broadcast-Interactivity-on-or-off?language=en_US)
- [Ads & Privacy FAQ - VIZIO](https://www.vizio.com/en/terms/privacy-policy/ads-and-privacy-faq)
- [Viewing Data Supplement - VIZIO](https://www.vizio.com/en/terms/privacy-policy/viewing-data-privacy-policy)
