# Insignia Fire TV

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `insignia_fire_tv`

- **Brand:** insignia
- **Aliases:** Insignia TV
- **Firmware families:** Fire OS
- **Summary counts:** 19 settled-safe · 4 conflict-flagged · 7 do-not-touch · 10 procedures · 2 tested CleanYourTV models
- **Manual & recovery guide:** [Insignia Fire TV manual](../manuals/insignia.md) · [Official doc](https://forestriverinc.com/files/Component-Manuals/Television/Insignia%20-%20Television%20Model%20All%20Fire%20TV%20Editions%20User%20Guide.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (19)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.ods.kindleconnect` | 3 | `adb shell pm disable-user --user 0 com.amazon.ods.kindleconnect` | `adb shell pm enable --user 0 com.amazon.ods.kindleconnect` |
| `com.amazon.alexa.externalmediaplayer.fireos` | 2 | `adb shell pm disable-user --user 0 com.amazon.alexa.externalmediaplayer.fireos` | `adb shell pm enable --user 0 com.amazon.alexa.externalmediaplayer.fireos` |
| `com.amazon.alexamediaplayer.runtime.ftv` | 2 | `adb shell pm disable-user --user 0 com.amazon.alexamediaplayer.runtime.ftv` | `adb shell pm enable --user 0 com.amazon.alexamediaplayer.runtime.ftv` |
| `com.amazon.cloud9` | 2 | `adb shell pm disable-user --user 0 com.amazon.cloud9` | `adb shell pm enable --user 0 com.amazon.cloud9` |
| `com.amazon.device.sale.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sale.service` | `adb shell pm enable --user 0 com.amazon.device.sale.service` |
| `com.amazon.device.sync` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync` | `adb shell pm enable --user 0 com.amazon.device.sync` |
| `com.amazon.device.sync.sdk.internal` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync.sdk.internal` | `adb shell pm enable --user 0 com.amazon.device.sync.sdk.internal` |
| `com.amazon.metrics.api` | 2 | `adb shell pm disable-user --user 0 com.amazon.metrics.api` | `adb shell pm enable --user 0 com.amazon.metrics.api` |
| `com.amazon.platform.fdrw` | 2 | `adb shell pm disable-user --user 0 com.amazon.platform.fdrw` | `adb shell pm enable --user 0 com.amazon.platform.fdrw` |
| `com.amazon.sync.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.sync.service` | `adb shell pm enable --user 0 com.amazon.sync.service` |
| `com.amazon.tv.alexaalerts` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexaalerts` | `adb shell pm enable --user 0 com.amazon.tv.alexaalerts` |
| `com.amazon.tv.alexanotifications` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |
| `com.amazon.tv.legal.notices` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.legal.notices` | `adb shell pm enable --user 0 com.amazon.tv.legal.notices` |
| `com.amazon.tv.support` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.support` | `adb shell pm enable --user 0 com.amazon.tv.support` |
| `com.amazon.whisperplay.contracts` | 2 | `adb shell pm disable-user --user 0 com.amazon.whisperplay.contracts` | `adb shell pm enable --user 0 com.amazon.whisperplay.contracts` |
| `com.amazon.whisperplay.service.install` | 2 | `adb shell pm disable-user --user 0 com.amazon.whisperplay.service.install` | `adb shell pm enable --user 0 com.amazon.whisperplay.service.install` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.neo.minerva` | 3 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva` | `adb shell pm enable --user 0 com.amazon.neo.minerva` |
| `com.amazon.neo.minerva.logcat` | 2 | `adb shell pm disable-user --user 0 com.amazon.neo.minerva.logcat` | `adb shell pm enable --user 0 com.amazon.neo.minerva.logcat` |

## Conflict-Flagged Packages — Sources Disagree (4)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.avod` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-6) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) |
| `com.amazon.ftvads.deeplinking` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) |
| `com.amazon.tv.livetv` | `risky` | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) [src2](https://github.com/gathin23/cleanyourtv/discussions/2196) |
| `com.amazon.vizzini` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns42f201na22/debloat.txt) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-6) |

## Never-Touch / Bootloop Risk Packages (7)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Settings app access, App store / updates; do not disable. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) |
| `com.amazon.adep` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/pulgagr/tv-vibehack-firetv) |
| `com.amazon.firehomestarter` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) |
| `com.amazon.tv.quicksettings` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/insignia-ns55f301na25/debloat.txt) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629/page-6) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-insignia-fire-tv-launcher-replace` | `launcher_replace` | Android 16 | `safe` | 2 | 1 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-adb-disable` | `adb_disable` | Android 16, Fire OS 6, Fire OS 7 | `conflict_flagged` | 87 | 37 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-ad-telemetry-removal` | `ad_telemetry_removal` | Fire OS 6 | `do_not_touch` | 0 | 6 | 2026-12-23 |
| `fire-tv-insignia-fire-tv-ota-block` | `ota_block` | Android 16 | `do_not_touch` | 0 | 2 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 5 | 7 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 133 | 46 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
