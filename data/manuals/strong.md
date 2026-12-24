# Strong — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Strong Leap S3

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `strong_leap_s3`
- **Official Manual / Guide:** [4K UHD STREAMING TV BOX LEAP-S3+ / LEAP-S3+V2](https://doc.av-connection.com/Products/Strong/ST-LEAPS3V2_Manual_EN.pdf)
- **Support Page:** [https://www.strong-eu.com/faq-produits/how-do-i-reset-the-leap-s3-to-its-factory-settings](https://www.strong-eu.com/faq-produits/how-do-i-reset-the-leap-s3-to-its-factory-settings)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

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

### Sources

- [Reset, reboot and firmware update / STRONG Support](https://www.strong-eu.com/faq-produits/how-do-i-reset-the-leap-s3-to-its-factory-settings)
- [How do I reset the LEAP S3 to its factory settings ? / STRONG ...](https://www.strong-eu.com/faq-produits/how-do-i-reset-the-leap-s3-to-its-factory-settings-leap-s3-v2)
- [4K UHD STREAMING TV BOX LEAP-S3+ / LEAP-S3+V2](https://doc.av-connection.com/Products/Strong/ST-LEAPS3V2_Manual_EN.pdf)
- [Strong Leap-S3 Google TV Box User Manual](https://manuals.plus/asin/B0BZJP5FYW.pdf)
- [STRONG LEAP-S3 4K Ultra HD Google TV Box User Manual](https://manuals.plus/strong/leap-s3-4k-ultra-hd-google-tv-box-manual.pdf)
