# Tcl — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## TCL Google TV

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `tcl_google_tv`
- **Model codes observed:** 98C735
- **Official Manual / Guide:** [C6K/C7K/C8K SERIES - TCL](https://www.tcl.com/content/dam/brandsite/region/australia/products/tv/c-series/c6k/downloads/C6K_User_Manual.pdf)
- **ADB / Debug Notes:** Standard TCP ADB port is 5555 (alternate port(s) observed on some firmware: 6178).

### Developer Options & Debugging

1. Open Settings > System > About > Android TV OS build.
2. Press Select 7 times to enable Developer options.
3. Open Settings > System > Developer options and turn on USB debugging (and Wireless debugging if available).
4. Authorize the ADB prompt on the TV screen; turn debugging back off after completing changes.

### Factory Reset

1. Software reset: Settings > System > About > Reset > Factory data reset.
2. If stuck in a launcher loop, try re-enabling the stock launcher via ADB before resetting.

### Recovery / Fastboot / Hardware Reset

1. Chromecast/Streamer: hold the physical button on the device until the LED changes/blinks to initiate factory reset.
2. TV sets (TCL/Sony/Hisense): unplug power, hold the rear/bottom physical button while plugging back in — see OEM link for exact timing.

### Remote & Button Combos

- See CleanYourTV hardware note (iffalcon-32s45-c06.md) for remote key handling details.
- See CleanYourTV hardware note (tcl-32s5k-g13.md) for remote key handling details.
- See CleanYourTV hardware note (tcl-55c728-g05-4k-gb.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for tcl-55c728-g05-4k-gb.
- CleanYourTV documents recovery/boot precautions for tcl-55p71b-pro-g09.
- CleanYourTV documents recovery/boot precautions for tcl-75c63b.
- CleanYourTV documents recovery/boot precautions for tcl-75qm751g-qm7.

### Sources

- [C6K/C7K/C8K SERIES - TCL](https://www.tcl.com/content/dam/brandsite/region/australia/products/tv/c-series/c6k/downloads/C6K_User_Manual.pdf)
- [TCL Google TV Built in User Manual](https://support.tcl.com/en_US/tcl-google-tv-built-in-user-manual)
- [TCL — Performing a Factory Reset on a TCL Google TV.](https://support.tcl.com/en_CA/factory-reset-googletv)
- [How can I Restore a TCL Google TV in Recovery Mode?](https://support.tcl.com/en_CA/troubleshooting/how-can-i-restore-a-tcl-google-tv-in-recovery-mode)
- [TCL — How to Troubleshoot a TCL Google TV in Recovery Mode](https://support.tcl.com/en_US/how-to-troubleshoot-a-tcl-google-tv-in-recovery-mode)
