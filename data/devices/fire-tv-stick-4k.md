# Fire TV Stick 4K

> Back to [index.md](../../index.md) | Platform: `fire_tv` | Category: **TV** | Scope: `fire_tv_stick_4k`

- **Brand:** amazon
- **Aliases:** Firestick 4K
- **Firmware families:** Fire OS
- **Summary counts:** 21 settled-safe · 31 conflict-flagged · 26 do-not-touch · 7 procedures · 2 tested CleanYourTV models
- **Manual & recovery guide:** [Fire TV Stick 4K manual](../manuals/amazon.md) · [Official doc](https://www.amazon.com/gp/help/customer/display.html?nodeId=GBVZEZKT6A6LH4UP)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (21)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.amazon.alexa.externalmediaplayer.fireos` | 2 | `adb shell pm disable-user --user 0 com.amazon.alexa.externalmediaplayer.fireos` | `adb shell pm enable --user 0 com.amazon.alexa.externalmediaplayer.fireos` |
| `com.amazon.alexamediaplayer.runtime.ftv` | 2 | `adb shell pm disable-user --user 0 com.amazon.alexamediaplayer.runtime.ftv` | `adb shell pm enable --user 0 com.amazon.alexamediaplayer.runtime.ftv` |
| `com.amazon.cloud9` | 2 | `adb shell pm disable-user --user 0 com.amazon.cloud9` | `adb shell pm enable --user 0 com.amazon.cloud9` |
| `com.amazon.ods.kindleconnect` | 2 | `adb shell pm disable-user --user 0 com.amazon.ods.kindleconnect` | `adb shell pm enable --user 0 com.amazon.ods.kindleconnect` |
| `com.amazon.tv.alexaalerts` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexaalerts` | `adb shell pm enable --user 0 com.amazon.tv.alexaalerts` |
| `com.amazon.tv.alexanotifications` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.alexanotifications` | `adb shell pm enable --user 0 com.amazon.tv.alexanotifications` |
| `com.amazon.tv.ffsprovisioneeclient` | 2 | `adb shell pm disable-user --user 0 com.amazon.tv.ffsprovisioneeclient` | `adb shell pm enable --user 0 com.amazon.tv.ffsprovisioneeclient` |
| `com.amazon.whad` | 2 | `adb shell pm disable-user --user 0 com.amazon.whad` | `adb shell pm enable --user 0 com.amazon.whad` |
| `com.amazon.whasettings` | 2 | `adb shell pm disable-user --user 0 com.amazon.whasettings` | `adb shell pm enable --user 0 com.amazon.whasettings` |
| `com.amazon.ags.app` | 4 | `adb shell pm disable-user --user 0 com.amazon.ags.app` | `adb shell pm enable --user 0 com.amazon.ags.app` |
| `com.amazon.alexashopping` | 3 | `adb shell pm disable-user --user 0 com.amazon.alexashopping` | `adb shell pm enable --user 0 com.amazon.alexashopping` |
| `com.amazon.application.compatibility.enforcer` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer` |
| `com.amazon.application.compatibility.enforcer.sdk.library` | 2 | `adb shell pm disable-user --user 0 com.amazon.application.compatibility.enforcer.sdk.library` | `adb shell pm enable --user 0 com.amazon.application.compatibility.enforcer.sdk.library` |
| `com.amazon.dcp` | 2 | `adb shell pm disable-user --user 0 com.amazon.dcp` | `adb shell pm enable --user 0 com.amazon.dcp` |
| `com.amazon.device.sync` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync` | `adb shell pm enable --user 0 com.amazon.device.sync` |
| `com.amazon.device.sync.sdk.internal` | 2 | `adb shell pm disable-user --user 0 com.amazon.device.sync.sdk.internal` | `adb shell pm enable --user 0 com.amazon.device.sync.sdk.internal` |
| `com.amazon.platform.fdrw` | 2 | `adb shell pm disable-user --user 0 com.amazon.platform.fdrw` | `adb shell pm enable --user 0 com.amazon.platform.fdrw` |
| `com.amazon.sharingservice.android.client.proxy` | 2 | `adb shell pm disable-user --user 0 com.amazon.sharingservice.android.client.proxy` | `adb shell pm enable --user 0 com.amazon.sharingservice.android.client.proxy` |
| `com.amazon.shpm` | 2 | `adb shell pm disable-user --user 0 com.amazon.shpm` | `adb shell pm enable --user 0 com.amazon.shpm` |
| `com.amazon.sync.service` | 2 | `adb shell pm disable-user --user 0 com.amazon.sync.service` | `adb shell pm enable --user 0 com.amazon.sync.service` |
| `com.svox.pico` | 2 | `adb shell pm disable-user --user 0 com.svox.pico` | `adb shell pm enable --user 0 com.svox.pico` |

## Conflict-Flagged Packages — Sources Disagree (31)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.amazon.aca` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.audiohome` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.bueller.music` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.ceviche` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.client.metrics.api` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.dp.logger` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.gamehub` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.hybridadidservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.kso.blackbird` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.minitv.android.app` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.perfcollection` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.shoptv.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.shoptv.firetv.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.sneakpeek` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.spotify.mediabrowserservice` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.storm.lightning.tutorial` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tahoe` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tmm.tutorial` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tv.developer.dataservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tv.easyupgrade` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tv.releasenotes` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.wirelessmetrics.service` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.device.software.ota` | `risky` | Load-bearing system component affecting System OTA updates; do not disable. | [src1](https://github.com/swyqqecoder/firetv-os6-debloat) [src2](https://xdaforums.com/t/getting-all-blacklisted-system-user-packages-back-any-fire-os-version-root-only.4579645) [src3](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.ime` | `do_not_touch` | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.amazon.avod` | `risky` | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/roy9611/firetv-safe-debloat) [src2](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.device.messaging` | `risky` | Reported feature breakage or app crashes after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src3](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.device.settings` | `risky` | Reported breakage: Settings app access, Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-stick-4k-packages-to-disable-and-debloat-on-firmware-6-2-6-8-test-in-progress.4060645) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.ssmsys` | `risky` | Caution: may affect Wi-Fi / network connectivity, Settings app access depending on firmware. | [src1](https://github.com/humblemuzzu/dumbtv/blob/main/docs/TROUBLESHOOTING.md) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.amazon.tcomm.client` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.providers.downloads` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |

## Never-Touch / Bootloop Risk Packages (26)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.amazon.device.crashmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.device.logmanager` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.device.metrics` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.diode` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.ftvads.deeplinking` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.tv.csapp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.tv.settings` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.venezia` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.fireos.usagestats.proxy` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.client.metrics` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.firehomestarter` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.imp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2023/debloat.txt) |
| `com.amazon.minerva.client.api` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.securitysyncclient` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tcomm` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tv.oobe` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.vizzini` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.whisperlink.core.android` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/amazon-fire-tv-stick-4k-2018/debloat.txt) |
| `com.amazon.tv.ime` | 1 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://debloattv.com/fire-tv-debloat) [src2](https://github.com/roy9611/firetv-safe-debloat) [src3](https://xdaforums.com/t/tool-open-source-firetv-clean-root-true-native-launcher-replacement-debloat-via-in-memory-root-0-ms-home-latency-fire-os-7.4805695) |
| `com.android.providers.downloads` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `com.android.systemui` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/wb2024/firestrip) [src2](https://xdaforums.com/t/guide-no-root-disable-bloatware-on-2nd-gen-fire-tv-stick.3674629) |
| `android.ext.services` | 1 | Bootloop or brick risk reported; also impacts Settings app access. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.adep` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.prism.android.service` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xdaforums.com/t/fire-tv-cube-3-gazelle-stable-debloat-list-temp-root-7-6-1-3-3701-7-6-4-6.4602371) |
| `com.amazon.tv.settings.v2` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://github.com/sarg338/homestead) |

## Structured Procedures (7)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `fire-tv-fire-tv-stick-4k-adb-disable` | `adb_disable` | Android 11 | `safe` | 1 | 0 | 2026-12-23 |
| `fire-tv-all-launcher-replace` | `launcher_replace` | Android 11, Fire OS 5, Fire OS 6 | `safe` | 6 | 6 | 2026-12-23 |
| `fire-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11, Fire OS 7 | `safe` | 4 | 0 | 2026-12-23 |
| `fire-tv-all-adb-disable` | `adb_disable` | Android 11, Fire OS 5, Fire OS 6 | `conflict_flagged` | 137 | 42 | 2026-12-23 |
| `fire-tv-all-rollback` | `rollback` | Fire OS 6 | `caution` | 0 | 0 | 2026-12-23 |
| `fire-tv-all-ota-block` | `ota_block` | Android 11, Fire OS 6 | `do_not_touch` | 0 | 5 | 2026-12-23 |
| `fire-tv-all-recovery` | `recovery` | Fire OS 5 | `do_not_touch` | 0 | 1 | 2026-12-23 |
