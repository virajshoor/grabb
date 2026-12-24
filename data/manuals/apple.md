# Apple — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Apple iPhone

- **Category:** PHONE | **Platform:** `ios` | **Scope:** `apple_iphone`
- **Official Manual / Guide:** [iPhone User Guide - Apple Inc.](https://cdsassets.apple.com/live/6GJYWVAV/user/ma1724_iphone_user_guide.pdf)
- **Support Page:** [https://support.apple.com/en-us/docs/iphone/300991](https://support.apple.com/en-us/docs/iphone/300991)
- **ADB / Debug Notes:** No Android ADB on this platform — see Developer Mode / Privacy steps above.

### Developer Options & Debugging

1. Apple iPhones do not expose ADB or Android Developer options.
2. For legitimate developer testing, open Settings > Privacy & Security > Developer Mode (appears after pairing with Xcode/Apple developer tools).
3. Use Finder (macOS) or Apple Devices (Windows) for backups, diagnostics, and IPSW recovery/restore.

### Factory Reset

1. Software reset: Settings > General > Transfer or Reset iPhone > Erase All Content and Settings.
2. Make an encrypted local backup or iCloud backup first.

### Recovery / Fastboot / Hardware Reset

1. Force restart (Face ID models): press Volume Up, press Volume Down, then hold Side button until the Apple logo appears.
2. Recovery mode: connect to Mac/PC, run the force-restart sequence and keep holding Side until the Restore screen appears.

### Remote & Button Combos

- Force restart / Recovery mode requires Volume Up, Volume Down, then holding Side button while connected to Mac/PC.

### Sources

- [iPhone 15 Manuals and Downloads - Apple Support](https://support.apple.com/en-us/docs/iphone/300991)
- [iPhone 16 Manuals and Downloads - Apple Support](https://support.apple.com/en-us/docs/iphone/301045)
- [iOS 18 Manuals and Downloads - Apple Support](https://support.apple.com/en-us/docs/iphone/pp171)
- [If you can't update or restore your iPhone or iPod touch](https://support.apple.com/en-in/118106)
- [If you can't update or restore your iPhone or iPod touch ...](https://support.apple.com/en-us/118106) (2026-12-11)

## Apple TV 4K (tvOS)

- **Category:** TV | **Platform:** `tvos` | **Scope:** `apple_tv_4k`
- **Official Manual / Guide:** [Apple TV 4K User Guide – Apple Support (UK)](https://support.apple.com/en-gb/guide/tv/-apd42d5243fc/tvos)
- **ADB / Debug Notes:** No Android ADB on this platform — see Developer Mode / Privacy steps above.

### Developer Options & Debugging

1. Apple TV (tvOS) does not use Android ADB.
2. Disable analytics & personalized ads under Settings > General > Privacy & Security > Analytics & Improvements and Apple Advertising.
3. Developer pairing uses Xcode over the local network; no sideloading/debloat ADB scripts apply.

### Factory Reset

1. Software reset: Settings > System > Reset > Reset (or Reset and Update).

### Recovery / Fastboot / Hardware Reset

1. Apple TV 4K models have no USB-C port for user DFU restore; hold Back + TV/Control Center on Siri Remote to restart, or use Settings > System > Reset.

### Sources

- [Apple TV 4K User Guide – Apple Support (UK)](https://support.apple.com/en-gb/guide/tv/-apd42d5243fc/tvos)
- [Apple TV 4K User Guide - Apple Support](https://support.apple.com/guide/tv/welcome-apd42d5243fc/tvos)
- [Adjust privacy settings on Apple TV 4K - Apple Support](https://support.apple.com/guide/tv/adjust-privacy-settings-atvb66239fa1/tvos)
- [7 Apple TV Privacy Settings to Change and What They Limit](https://apple.gadgethacks.com/how-to/7-apple-tv-privacy-settings-to-change-and-what-they-limit/) (2026-09-09)
- [Seven Apple TV settings to limit tracking without breaking ...](https://appleinsider.com/inside/apple-tv-4k/tips/seven-apple-tv-settings-can-limit-tracking-without-breaking-streaming) (2026-09-08)
