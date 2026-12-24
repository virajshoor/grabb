# Roku — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Roku TV / Roku OS

- **Category:** TV | **Platform:** `roku` | **Scope:** `roku_tv`
- **Official Manual / Guide:** [Roku TV User Guide v12.5 for U.S., English](https://image.roku.com/c3VwcG9ydC1B/RokuTVUserGuide-Fall2023-12-5-enUS.pdf)
- **ADB / Debug Notes:** No Android ADB on this platform — see Developer Mode / Privacy steps above.

### Developer Options & Debugging

1. Roku TVs/players do not use Android ADB; they expose Developer Mode via remote keypresses and secret diagnostic menus.
2. Secret menu access varies by Roku OS build (e.g., Home x5 + directional codes) and can reset or change system settings — proceed carefully.
3. To limit ad tracking, open Settings > Privacy > Advertising and Smart TV Experience > Disable Use info from TV inputs (ACR).

### Factory Reset

1. Software reset: Settings > System > Advanced system settings > Factory reset.
2. Hardware reset: hold the recessed physical Reset button on the back/side of the Roku TV/player for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Unplug AC power for 60 seconds, or hold the physical Reset pinhole for 10+ seconds to enter Recovery / Factory Reset.

### Sources

- [Roku TV User Guide v12.5 for U.S., English](https://image.roku.com/c3VwcG9ydC1B/RokuTVUserGuide-Fall2023-12-5-enUS.pdf) (2023-12-05)
- [How to manage ad preferences / Official Roku Support](https://support.roku.com/article/manage-ad-preferences) (2026-06-18)
- [How to Block ADs on Roku TV? (4 Methods to Block ADs) - Appuals](https://appuals.com/block-ads-roku-tv/) (2025-07-17)
- [Roku device info context / Snowplow Documentation](https://docs.snowplow.io/docs/sources/roku-tracker/device-context/)
- [You Can Turn Off Roku Ads With This Setting / Lifehacker](https://lifehacker.com/those-roku-ads-are-just-a-setting-actually-1850287959) (2023-03-31)
