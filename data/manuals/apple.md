# Apple — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Apple iPhone

- **Category:** PHONE | **Platform:** `ios` | **Scope:** `apple_iphone`
- **Official Manual / Guide:** [How to start up from iOS Recovery - Apple Support](https://support.apple.com/en-us/128061)
- **ADB / Debug Notes:** No Android ADB on this platform — see Developer Mode steps above.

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

- [How to start up from iOS Recovery - Apple Support](https://support.apple.com/en-us/128061) (2026-12-03)
- [Force restart iPhone - Apple Support](https://support.apple.com/guide/iphone/force-restart-iphone-iph8903c3ee6/ios)
- [How-to force restart iPhone 15, enable recovery mode, DFU ...](https://9to5mac.com/2023/09/29/how-to-power-off-force-restart-iphone-15-recovery-mode-dfu-mode-tutorial-video/)
- [How to put an iPhone in recovery mode? - Apple Community](https://discussions.apple.com/thread/254903255) (2023-06-03)
- [Recovering, Reviving, and Restoring iPhone or iPad — Apple ...](https://it-training.apple.com/support/tutorials/course/sup150/)
