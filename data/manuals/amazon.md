# Amazon — Official Manuals & Recovery Guides

> Back to [Manuals Index](README.md) | [Master index.md](../../index.md)

Concise synthesized checklists + direct links to official OEM manuals and support documentation. No copyrighted manual prose is copied.

## Amazon Fire Tablet (HD 8 / HD 10 / Max 11)

- **Category:** TABLET | **Platform:** `fire_tablet` | **Scope:** `amazon_fire_tablet`
- **Official Manual / Guide:** [Factory Reset Your Fire Tablet from Recovery Mode](https://digprjsurvey.amazon.com/csad/help/node/GBMYCY5F7P7XFMWH)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > Device Options > About Fire Tablet and tap Serial Number 7 times to unlock Developer Options.
2. Open Settings > Device Options > Developer Options and enable USB Debugging.
3. Connect via USB-C/Micro-USB, authorize the RSA fingerprint prompt, and disable USB Debugging when done.

### Factory Reset

1. Software reset: Settings > Device Options > Reset to Factory Defaults.
2. Back up local files and note your Amazon account details beforehand.

### Recovery / Fastboot / Hardware Reset

1. Power off completely, then hold Volume Down + Power (or Volume Up + Power on older HD generations) until the Amazon System Recovery menu appears.

### Known Quirks

- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [Factory Reset Your Fire Tablet from Recovery Mode](https://digprjsurvey.amazon.com/csad/help/node/GBMYCY5F7P7XFMWH)
- [Factory Reset Your Fire Tablet - digprjsurvey.amazon.com](https://digprjsurvey.amazon.com/csad/help/node/GVKBNMH3RD5LS22D)
- [How to Fix a Freezing Tablet - Amazon Customer Service](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBMYCY5F7P7XFMWH)
- [Reset Fire Tablet, Fire TV, Kindle, and Echo - Amazon ...](https://www.amazon.com/gp/help/customer/display.html?nodeId=GCY6UVMHJ9M2X2A6)
- [Find Support For Your Amazon Fire Tablet - Amazon Customer ...](https://www.amazon.com/gp/help/customer/display.html?nodeId=GJDXXK9NZ6FMB8PJ)

## Fire TV Cube

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `fire_tv_cube`
- **Official Manual / Guide:** [Reset Your Fire TV Cube - digprjsurvey.amazon.com](https://digprjsurvey.amazon.com/csad/help/node/GVPTVP6XXK7YKCHF)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > My Fire TV > About.
2. Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.
3. Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.
4. Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.

### Factory Reset

1. Software reset: Settings > My Fire TV > Reset to Factory Defaults.
2. Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.
2. OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.

### Sources

- [Reset Your Fire TV Cube - digprjsurvey.amazon.com](https://digprjsurvey.amazon.com/csad/help/node/GVPTVP6XXK7YKCHF)
- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [Reset Fire Tablet, Fire TV, Kindle, and Echo - Amazon ...](https://www.amazon.com/gp/help/customer/display.html?nodeId=GCY6UVMHJ9M2X2A6)
- [Reset Your Fire TV Cube - Amazon Customer Service](https://www.amazon.com/gp/help/customer/display.html?nodeId=TSVNWM71h61jE5nCYv)
- [How to Enable Developer Options on Fire TV & Firestick](https://anexplorer.io/devmode/android/fire-tv) (2026-12-01)

## Fire TV Stick 4K

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `fire_tv_stick_4k`
- **Official Manual / Guide:** [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > My Fire TV > About.
2. Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.
3. Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.
4. Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.

### Factory Reset

1. Software reset: Settings > My Fire TV > Reset to Factory Defaults.
2. Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.
2. OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.

### Remote & Button Combos

- Fire TV remote factory reset combo referenced: hold Back + Right.

### Sources

- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [How to Contact Fire TV Customer Service for Support - Amazon ...](https://www.amazon.com/gp/help/customer/display.html?nodeId=GHH5TUHA7677G4HJ)
- [Reset Fire TV Smart TV to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GV5TPWSMQCECWQJ5)
- [How to Fix Your Fire TV Stick or Fire TV frozen screen ...](https://www.amazon.com/gp/help/customer/display.html?nodeId=TvyQ0ofQ7bQk70Hb5k)
- [Reset Fire TV Stick setting - amazonforum.my.site.com](https://amazonforum.my.site.com/s/question/0D56Q0000E4sq9HSQQ/reset-fire-tv-stick-setting)

## Fire TV Stick 4K Max

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `fire_tv_stick_4k_max`
- **Official Manual / Guide:** [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > My Fire TV > About.
2. Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.
3. Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.
4. Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.

### Factory Reset

1. Software reset: Settings > My Fire TV > Reset to Factory Defaults.
2. Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.
2. OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.

### Known Quirks

- Standard 7-tap build/OS version Developer Options unlock confirmed.

### Sources

- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [How to Enable Developer Options on Fire TV & Firestick](https://anexplorer.io/devmode/android/fire-tv) (2026-12-01)
- [How to Turn On Developer Options on Firestick (Fire TV Guide)](https://helpdeskgeek.com/how-to-turn-on-developer-options-on-firestick/) (2026-02-17)
- [How to Access Developer Options on Firestick](https://thetechgorilla.com/developer-options-on-firestick/) (2026-07-09)
- [Fire Stick ADB debugging: find it and turn it on / TV Remotely](https://tvremotely.com/guides/fire-tv-adb-debugging/) (2026-12-04)

## Fire TV Stick Lite

- **Category:** TV | **Platform:** `fire_tv` | **Scope:** `fire_tv_stick_lite`
- **Official Manual / Guide:** [Amazon Fire TV Quick Start Guides and User Manuals](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)
- **ADB / Debug Notes:** Standard TCP/USB ADB port is 5555 once Developer options are enabled.

### Developer Options & Debugging

1. Open Settings > My Fire TV > About.
2. Highlight your Fire TV device name and press Select 7 times to reveal Developer Options.
3. Open Settings > My Fire TV > Developer Options and turn on ADB Debugging.
4. Connect via `adb connect <stick-ip>:5555` and accept the authorization prompt; turn ADB Debugging off afterward.

### Factory Reset

1. Software reset: Settings > My Fire TV > Reset to Factory Defaults.
2. Remote shortcut (most Fire TV sticks/cubes): hold Back + Right on the directional ring for ~10 seconds.

### Recovery / Fastboot / Hardware Reset

1. Fire TV remotes generally do not boot an Android Recovery menu directly; use the Back + Right 10-second reset shortcut or official Amazon Help steps.
2. OTG keyboard combo (Alt + PrintScreen + I) or hardware reset applies only to specific older Fire OS builds.

### Remote & Button Combos

- Fire TV remote factory reset combo referenced: hold Back + Right.

### Known Quirks

- CleanYourTV documents recovery/boot precautions for xiaomi-l55mb-fpeu.

### Sources

- [Amazon Fire TV Quick Start Guides and User Manuals](https://www.amazon.com/gp/help/customer/display.html?nodeId=201348270)
- [Reset Your Fire TV Device to Factory Settings - amazon.com](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)
- [AMAZON FIRE TV STICK USER MANUAL Pdf Download / ManualsLib](https://www.manualslib.com/manual/903655/Amazon-Fire-Tv-Stick.html)
- [How to Reset Your Firestick to Factory Settings - wikiHow](https://www.wikihow.com/Reset-Firestick) (2025-12-10)
- [How to Reset and Resync a Fire TV Remote: All Generations](https://www.wikihow.com/Reset-Firestick-Remote) (2026-09-21)
