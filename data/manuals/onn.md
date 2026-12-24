# Onn — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## onn Google TV 4K

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `onn_google_tv`
- **Official Manual / Guide:** [Conf. to UL STD.62368-1 Cert. to CSA STD. C22.2 No. 62368-1 ...](https://www.androidtv-guide.com/wp-content/uploads/2023/08/onn4k-gtv-manual-DV6105Z_QSG.pdf)
- **Support Page:** [https://manuals.plus/onn/8822k4vtg-4k-streaming-box-with-google-tv-manual](https://manuals.plus/onn/8822k4vtg-4k-streaming-box-with-google-tv-manual)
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

- [Conf. to UL STD.62368-1 Cert. to CSA STD. C22.2 No. 62368-1 ...](https://www.androidtv-guide.com/wp-content/uploads/2023/08/onn4k-gtv-manual-DV6105Z_QSG.pdf)
- [onn 8822K4VTG 4K Streaming Box with Google TV User Guide](https://manuals.plus/onn/8822k4vtg-4k-streaming-box-with-google-tv-manual) (2023-08-01)
- [onn TV Support / Home Page](https://www.onntvsupport.com/s/)
- [onn TV Support / User Manual Search](https://www.onntvsupport.com/s/user-manual-search)
- [Onn4k GTV Manual DV6105Z - QSG / PDF / Electromagnetic ...](https://www.scribd.com/document/803329923/onn4k-gtv-manual-DV6105Z-QSG)
