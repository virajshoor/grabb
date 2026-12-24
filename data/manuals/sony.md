# Sony — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Sony Xperia

- **Category:** PHONE | **Platform:** `android_generic` | **Scope:** `sony_xperia`
- **Official Manual / Guide:** [User guide - Sony Group Portal](https://www.sony.com/electronics/support/res/manuals/F132/45366d0a12548be88ac539270872b6ad/F1321001M.pdf)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > About phone > Build number.
2. Tap Build number 7 times and enter your screen lock if prompted.
3. Open Settings > System > Developer options and enable USB debugging (or Wireless debugging).
4. Authorize your computer's RSA prompt and disable debugging after finishing.

### Factory Reset

1. Software reset: Settings > System > Reset options > Erase all data (factory reset).
2. Back up personal files and 2FA authenticators before resetting.

### Recovery / Fastboot / Hardware Reset

1. Power off completely, then hold Volume Down + Power to reach Fastboot/Bootloader mode.
2. Use volume keys to select Recovery mode and confirm with Power (on Pixel, hold Power + press Volume Up once at the No Command screen).

### Sources

- [User guide - Sony Group Portal](https://www.sony.com/electronics/support/res/manuals/F132/45366d0a12548be88ac539270872b6ad/F1321001M.pdf)
- [Restarting, resetting and repairing - Sony](https://helpguide.sony.net/mobile/xperia-1/v1/en-us/contents/restarting-resetting-and-repairing.html)
- [Xperia 1 VI XQ-EC54/XQ-EC72 / Help Guide / Restarting and ...](https://helpguide.sony.net/mobile/xperia-1m6/v1/en/contents/restart_reset_device.html)
- [Manuals for Mobile Phones / Sony UK](https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/manuals)
- [Manuals for Xperia 1 VI 256GB / Sony UK](https://www.sony.co.uk/electronics/support/mobile-phones-tablets-mobile-phones/xperia-1-vi-256gb/manuals)

## Sony Bravia Google TV

- **Category:** TV | **Platform:** `google_tv` | **Scope:** `sony_bravia_google_tv`
- **Official Manual / Guide:** [Help Guide / If a full reset (restart) of the TV is required](https://helpguide.sony.net/tv/faep1/v1/en/08-01_03.html)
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

### Remote & Button Combos

- Cold-boot hardware reset: hold physical Power button while reconnecting AC power.
- See CleanYourTV hardware note (epson-ef21-settings-key.md) for remote key handling details.
- See CleanYourTV hardware note (sony-bravia-4k-ae2-eu-remote-keys.md) for remote key handling details.
- See CleanYourTV hardware note (sony-bravia-4k-vh2-remote-keys.md) for remote key handling details.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for sony-k-55xr35m2.
- CleanYourTV documents recovery/boot precautions for sony-kd-65a8f-tw.

### Sources

- [Help Guide / If a full reset (restart) of the TV is required](https://helpguide.sony.net/tv/faep1/v1/en/08-01_03.html)
- [Help Guide / Factory data reset](https://helpguide.sony.net/tv/musltn1/v1/en-003/contents/TP1001690105.html)
- [Sony BRAVIA Troubleshooting Guide](https://services.sony.co.uk/supportmvc/en/content/triage/pos/factory-reset-procedure-android/10336/4?SI=nmplxomo0n20tlm3f4bx3f1w)
- [Experiencing TV issues? Reset your TV with a soft restart ...](https://www.sony.co.uk/electronics/support/articles/00274122)
- [How to restart, perform a power reset, or restore your ...](https://www.sony.com/electronics/support/articles/00159487) (2026-09-29)
