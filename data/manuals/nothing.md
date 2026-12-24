# Nothing — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Nothing Phone (2 / 2a / 3a)

- **Category:** PHONE | **Platform:** `android_generic` | **Scope:** `nothing_phone`
- **Official Manual / Guide:** [Phone (2a) User Guide 202501-new - nothing.wiki](http://nothing.wiki/download/phone_2a_user_guide.pdf)
- **Support Page:** [https://in.nothing.tech/pages/support-product-help](https://in.nothing.tech/pages/support-product-help)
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

### Known Quirks

- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [Product Guide – Nothing India](https://in.nothing.tech/pages/support-product-help)
- [Product Guide - Nothing Intl](https://intl.nothing.tech/pages/support-product-help)
- [Product Guide – Nothing](https://nothing.tech/pages/support-product-help)
