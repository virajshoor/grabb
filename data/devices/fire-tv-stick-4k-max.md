# Fire TV Stick 4K Max

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_tv_stick_4k_max`

- **Brand:** amazon
- **Aliases:** Firestick 4K Max
- **Firmware families:** Fire OS
- **Summary counts:** 12 settled-safe · 43 conflict-flagged · 23 do-not-touch · 10 procedures · 2 tested CleanYourTV models
- **Manual & recovery guide:** [Fire TV Stick 4K Max manual](../manuals/amazon.md) · [Official doc](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (12)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.ags.app` | 4 | `adb shell pm disable-user --user 0 com.amazon.ags.app` | `adb shell pm enable --user 0 com.amazon.ags.app` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.device.sale.service` | 3 | `adb shell pm disable-user --user 0 com.amazon.device.sale.service` | `adb shell pm enable --user 0 com.amazon.device.sale.service` |
| `com.amazon.application.compatibility.enforcer` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer` |
| `com.amazon.application.compatibility.enforcer.sdk.library` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer.sdk.library` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer.sdk.library` |
| `com.amazon.dcp` | 2 | `adb shell pm disable-user --user 0 com.amazon.dcp` | `adb shell pm enable --user 0 com.amazon.dcp` |
| `com.amazon.device.sync` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync` | `adb shell pm enable --user 0 com.amazon.device.sync` |
| `com.amazon.device.sync.sdk.internal` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync.sdk.internal` | `adb shell pm enable --user 0 com.amazon.device.sync.sdk.internal` |
| `com.amazon.platform.fdrw` | 2 | `adb shell pm disable-user --user 0 com.amazon.platform.fdrw` | `adb shell pm enable --user 0 com.amazon.platform.fdrw` |
| `com.amazon.shpm` | 2 | `adb shell pm disable-user --user 0 com.amazon.shpm` | `adb shell pm enable --user 0 com.amazon.shpm` |
| `com.amazon.sync.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.sync.service` | `adb shell pm enable --user 0 com.amazon.sync.service` |
| `com.svox.pico` | 2 | `adb shell pm disable-user --user 0 com.svox.pico` | `adb shell pm enable --user 0 com.svox.pico` |

## Conflict-Flagged Packages — Sources Disagree (43)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.ceviche` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.dp.logger` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.franktvinput` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.gamehub` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.hedwig` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.hybridadidservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.kso.blackbird` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.livedeviceservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.perfc` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.perfcollection` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.privacypassservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.providers.contentsupport` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.shoptv.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.shoptv.firetv.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.sneakpeek` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.systemnotices` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tmm.tutorial` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.acr` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.developer.dataservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.easyupgrade` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.livetv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) |
| `com.amazon.tv.releasenotes` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.uxnotification` | `risky` | Caution: may affect Notifications or system gestures depending on firmware. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.wifilocker` | `risky` | Caution: may affect Wi-Fi / network connectivity depending on firmware. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.wirelessmetrics.service` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.awvflingreceiver` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.bueller.music` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) |
| `com.amazon.bueller.photos` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://tvdebloat.com/devices/amazon-fire-tv-stick-4k-max-2021) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) |
| `com.amazon.cast.sink` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.dialservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (23)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/artifu/firelauncher) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.venezia` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.client.metrics` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) |
| `com.amazon.device.crashmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.device.logmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.device.metrics` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.diode` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.firebat` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.ftvads.deeplinking` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.imp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tcomm` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tcomm.client` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.csapp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.tv.ime` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2021/debloat.txt) |
| `com.amazon.tv.oobe` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.amazon.whisperlink.core.android` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.fireos.usagestats.proxy` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-max-2023/debloat.txt) |
| `com.android.providers.downloads` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.systemui` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/sarg338/homestead) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-tv-stick-4k-max-ad-telemetry-removal` | `ad_telemetry_removal` | Fire OS 7 | `safe` | 1 | 2 | 2026-12-23 |
| `fire-tv-fire-tv-stick-4k-max-adb-disable` | `adb_disable` | Fire OS 7 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-fire-tv-stick-4k-max-launcher-replace` | `launcher_replace` | Fire OS 7 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-fire-tv-stick-4k-max-rollback` | `rollback` | Fire OS 7 | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 6 | 6 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 134 | 45 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
