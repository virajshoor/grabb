# Xiaomi TV

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `xiaomi_tv`

- **Brand:** xiaomi
- **Aliases:** Mi TV
- **Firmware families:** Android TV
- **Summary counts:** 205 settled-safe · 95 conflict-flagged · 84 do-not-touch · 10 procedures · 43 tested CleanYourTV models
- **Manual & recovery guide:** [Xiaomi TV manual](../manuals/xiaomi.md) · [Official doc](https://www.mi.com/global/support/article/KA-12918/)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (205)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.xm.webcontent` | 42 | `adb shell pm disable-user --user 0 com.xm.webcontent` | `adb shell pm enable --user 0 com.xm.webcontent` |
| `com.miui.tv.analytics` | 41 | `adb shell pm disable-user --user 0 com.miui.tv.analytics` | `adb shell pm enable --user 0 com.miui.tv.analytics` |
| `com.xiaomi.statistic` | 35 | `adb shell pm disable-user --user 0 com.xiaomi.statistic` | `adb shell pm enable --user 0 com.xiaomi.statistic` |
| `com.mitv.tvhome.atv` | 33 | `adb shell pm disable-user --user 0 com.mitv.tvhome.atv` | `adb shell pm enable --user 0 com.mitv.tvhome.atv` |
| `com.mitv.tvhome.michannel` | 23 | `adb shell pm disable-user --user 0 com.mitv.tvhome.michannel` | `adb shell pm enable --user 0 com.mitv.tvhome.michannel` |
| `android.autoinstalls.config.xiaomi.amelie` | 17 | `adb shell pm disable-user --user 0 android.autoinstalls.config.xiaomi.amelie` | `adb shell pm enable --user 0 android.autoinstalls.config.xiaomi.amelie` |
| `com.google.android.leanbacklauncher.recommendations` | 13 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `com.xiaomi.floatingframe` | 13 | `adb shell pm disable-user --user 0 com.xiaomi.floatingframe` | `adb shell pm enable --user 0 com.xiaomi.floatingframe` |
| `com.xiaomi.gamecenter.sdk.service.mibox` | 11 | `adb shell pm disable-user --user 0 com.xiaomi.gamecenter.sdk.service.mibox` | `adb shell pm enable --user 0 com.xiaomi.gamecenter.sdk.service.mibox` |
| `com.mitv.dream` | 10 | `adb shell pm disable-user --user 0 com.mitv.dream` | `adb shell pm enable --user 0 com.mitv.dream` |
| `com.mitv.shoplugin` | 10 | `adb shell pm disable-user --user 0 com.mitv.shoplugin` | `adb shell pm enable --user 0 com.mitv.shoplugin` |
| `com.mitv.tvhome.oemtab` | 10 | `adb shell pm disable-user --user 0 com.mitv.tvhome.oemtab` | `adb shell pm enable --user 0 com.mitv.tvhome.oemtab` |
| `com.xiaomi.mitv.handbook` | 10 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.handbook` | `adb shell pm enable --user 0 com.xiaomi.mitv.handbook` |
| `android.autoinstalls.config.xioami.dangal` | 8 | `adb shell pm disable-user --user 0 android.autoinstalls.config.xioami.dangal` | `adb shell pm enable --user 0 android.autoinstalls.config.xioami.dangal` |
| `com.mitv.cloudcontrol` | 8 | `adb shell pm disable-user --user 0 com.mitv.cloudcontrol` | `adb shell pm enable --user 0 com.mitv.cloudcontrol` |
| `com.xiaomi.mitv.tvpush.tvpushservice` | 8 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.tvpush.tvpushservice` | `adb shell pm enable --user 0 com.xiaomi.mitv.tvpush.tvpushservice` |
| `com.xiaomi.screenrecorder` | 8 | `adb shell pm disable-user --user 0 com.xiaomi.screenrecorder` | `adb shell pm enable --user 0 com.xiaomi.screenrecorder` |
| `com.duokan.videodaily` | 7 | `adb shell pm disable-user --user 0 com.duokan.videodaily` | `adb shell pm enable --user 0 com.duokan.videodaily` |
| `com.miui.analytics` | 7 | `adb shell pm disable-user --user 0 com.miui.analytics` | `adb shell pm enable --user 0 com.miui.analytics` |
| `com.xiaomi.mitv.calendar` | 7 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.calendar` | `adb shell pm enable --user 0 com.xiaomi.mitv.calendar` |
| `com.xiaomi.mitv.karaoke.service` | 7 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.karaoke.service` | `adb shell pm enable --user 0 com.xiaomi.mitv.karaoke.service` |
| `com.xiaomi.mitv.shop` | 7 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.shop` | `adb shell pm enable --user 0 com.xiaomi.mitv.shop` |
| `com.xiaomi.smarthome.tv` | 7 | `adb shell pm disable-user --user 0 com.xiaomi.smarthome.tv` | `adb shell pm enable --user 0 com.xiaomi.smarthome.tv` |
| `com.xiaomi.tv.gallery` | 7 | `adb shell pm disable-user --user 0 com.xiaomi.tv.gallery` | `adb shell pm enable --user 0 com.xiaomi.tv.gallery` |
| `com.xiaomi.amazon.alexa` | 6 | `adb shell pm disable-user --user 0 com.xiaomi.amazon.alexa` | `adb shell pm enable --user 0 com.xiaomi.amazon.alexa` |
| `com.xiaomi.mitv.healthdiagnosis` | 6 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.healthdiagnosis` | `adb shell pm enable --user 0 com.xiaomi.mitv.healthdiagnosis` |
| `com.xiaomi.tweather` | 6 | `adb shell pm disable-user --user 0 com.xiaomi.tweather` | `adb shell pm enable --user 0 com.xiaomi.tweather` |
| `com.android.smspush` | 5 | `adb shell pm disable-user --user 0 com.android.smspush` | `adb shell pm enable --user 0 com.android.smspush` |
| `com.mitv.tvlock` | 5 | `adb shell pm disable-user --user 0 com.mitv.tvlock` | `adb shell pm enable --user 0 com.mitv.tvlock` |
| `co.sensara.tv.mitv` | 4 | `adb shell pm disable-user --user 0 co.sensara.tv.mitv` | `adb shell pm enable --user 0 co.sensara.tv.mitv` |
| `com.mediatek.wwtv.webview` | 4 | `adb shell pm disable-user --user 0 com.mediatek.wwtv.webview` | `adb shell pm enable --user 0 com.mediatek.wwtv.webview` |
| `com.mitv.screensaver` | 4 | `adb shell pm disable-user --user 0 com.mitv.screensaver` | `adb shell pm enable --user 0 com.mitv.screensaver` |
| `com.xiaomi.mitv.health` | 4 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.health` | `adb shell pm enable --user 0 com.xiaomi.mitv.health` |
| `com.xiaomi.mitv.hyper.screensaver` | 4 | `adb shell pm disable-user --user 0 com.xiaomi.mitv.hyper.screensaver` | `adb shell pm enable --user 0 com.xiaomi.mitv.hyper.screensaver` |
| `android.autoinstalls.config.google.gtvpai` | 3 | `adb shell pm disable-user --user 0 android.autoinstalls.config.google.gtvpai` | `adb shell pm enable --user 0 android.autoinstalls.config.google.gtvpai` |
| `android.autoinstalls.config.soc.amlogic` | 3 | `adb shell pm disable-user --user 0 android.autoinstalls.config.soc.amlogic` | `adb shell pm enable --user 0 android.autoinstalls.config.soc.amlogic` |
| `com.android.backupconfirm` | 3 | `adb shell pm disable-user --user 0 com.android.backupconfirm` | `adb shell pm enable --user 0 com.android.backupconfirm` |
| `com.android.camera2` | 3 | `adb shell pm disable-user --user 0 com.android.camera2` | `adb shell pm enable --user 0 com.android.camera2` |
| `com.android.ext.adservices.api` | 3 | `adb shell pm disable-user --user 0 com.android.ext.adservices.api` | `adb shell pm enable --user 0 com.android.ext.adservices.api` |
| `com.android.providers.calendar` | 3 | `adb shell pm disable-user --user 0 com.android.providers.calendar` | `adb shell pm enable --user 0 com.android.providers.calendar` |

_Showing top 40 of 205. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (95)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.xiaomi.mitv.tvmanager` | `risky` | Load-bearing system component affecting Home screen / launcher navigation, App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mffu0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mftr0-android14/debloat.txt) |
| `com.mitv.gallery` | `risky` | Load-bearing system component affecting Home screen / launcher navigation, Chromecast / casting; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) |
| `com.google.android.youtube.tvmusic` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) |
| `com.google.android.katniss` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-mooq3/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.mitv.videoplayer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mooq0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) |
| `com.mitv.milinkservice` | `risky` | Load-bearing system component affecting Chromecast / casting; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) |
| `com.xiaomi.mitv.mediaexplorer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mooq0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) |
| `com.google.android.marvin.talkback` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-tv-a-pro-2026/debloat.txt) |
| `com.google.android.syncadapters.calendar` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-smart-projector-c025rgn/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-tv-a-pro-2026/debloat.txt) |
| `com.google.android.youtube.tv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu1/debloat.txt) |
| `com.xiaomi.tvqs.overseas.y24` | `risky` | Load-bearing system component affecting Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moeu0/debloat.txt) [src2](https://debloattv.com/xiaomi-tv-debloat) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu0/debloat.txt) |
| `com.graymatrix.did` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv4i-magnolia/debloat.txt) |
| `com.mxtech.videoplayer.television` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-tv-a-pro-2026/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-mooq3/debloat.txt) |
| `com.sonyliv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr0/debloat.txt) |
| `com.mitv.ABUpdateStatus` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mosr4/debloat.txt) |
| `com.netflix.tokenmanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-ayfr0/debloat.txt) |
| `com.xiaomi.mitv.scenemode` | `risky` | Caution: may affect Settings app access depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor0/debloat.txt) [src2](https://debloattv.com/xiaomi-tv-debloat) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) |
| `com.aha.mitv` | `risky` | Caution: may affect Notifications or system gestures depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mooq0/debloat.txt) |
| `com.android.tv` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) [src2](https://bhupixb.github.io/blog/11-minimal-mitv-launcher) |
| `com.crunchyroll.crunchyroid` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv4i-magnolia/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-mooq3/debloat.txt) |
| `com.disney.disneyplus` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu0/debloat.txt) |
| `com.google.android.onetimeinitializer` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) |
| `com.miui.misightservice` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moeu0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mffu0/debloat.txt) |
| `com.nousguide.android.rbtv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) |
| `com.sohu.inputmethod.sogou.tv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mteq0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-astp0/debloat.txt) |
| `com.xiaomi.mitv.detection` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moeu0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) |
| `com.zee5.xiaomiTV` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2-android11/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso2/debloat.txt) |
| `in.startv.hotstar` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr0/debloat.txt) |
| `com.mediatek.androidbox` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-43d1200b/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/turbo-x-40as60t/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) |
| `com.android.toofifi` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/magcubic-hy300-pro-plus/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-l018/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (84)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.tungsten.setupwraith` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://iamzaychik.github.io/android/manage-xiaomi-tv-packages-with-adb.html) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.google.android.apps.mediashell` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Chromecast / casting; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/alpefe/xiaomi-tv-debloat) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.google.android.partnersetup` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axso1/debloat.txt) |
| `com.mitv.overseaservice` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-mooq3/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) |
| `com.google.android.tv.remote.service` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-afmu0/debloat.txt) |
| `com.mitv.tvhome` | 0 | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-antl0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/redmi-mitv-mftp0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-ansp0/debloat.txt) |
| `com.xiaomi.mitv.smartpanel` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-astr0/debloat-50-2025.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-astr0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mffu0/debloat.txt) |
| `com.mi.bluetooth` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfr1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) |
| `com.mitv.livetv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moeu0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor0/debloat.txt) |
| `com.mediatek.hotkey.dispatcher` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mooq0/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mssp2/debloat.txt) |
| `com.mediatek.tv.service` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mooq0/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moor2/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mosr4/debloat.txt) |
| `com.mediatek.wwtv.tvcenter` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/alpefe/xiaomi-tv-debloat) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-smart-projector-c025rgn/debloat.txt) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://bhupixb.github.io/blog/11-minimal-mitv-launcher) |
| `com.google.android.tts` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-aesp0/debloat.txt) |
| `com.mitv.setup` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://debloattv.com/xiaomi-tv-debloat) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-axfu0/debloat.txt) |
| `com.android.bluetooth` | 0 | Load-bearing system component affecting Remote control / voice assistant, Bluetooth / accessory pairing; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.inputmethod.latin` | 0 | Load-bearing system component affecting Settings app access, On-screen keyboard input; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Settings app access, On-screen keyboard input; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.fengmi.fmsettings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.fengmi.projector.imaging` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.fengmi.projector176FGN` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.formovie.fmutils` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.formovie.launchboard` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mi-4k-laser-projector-150/debloat.txt) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.mediatek.tv.agent` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-moeu0/debloat.txt) |
| `com.mediatek.tvinputservice.arbitratorservice` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/alpefe/xiaomi-tv-debloat) |
| `com.package.name` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://stackoverflow.com/questions/63859597/how-do-i-restore-previously-removed-android-system-app-with-adb) |
| `com.xiaodianshi.tv.yst` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-astp1/debloat.txt) |
| `com.xiaomi.mitv.advertise` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-mftr0-android14/debloat.txt) |
| `tv.agent` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://debloattv.com/xiaomi-tv-debloat) |
| `tv.remote.service` | 0 | Load-bearing system component affecting Chromecast / casting, Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xiaomi-mitv-ayfr0/debloat.txt) |
| `com.cvte.tv.setting` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-pb766/debloat.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |

## Structured Procedures (10)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-tv-xiaomi-tv-launcher-replace` | `launcher_replace` | Android 14 | `safe` | 1 | 3 | 2026-12-23 |
| `android-tv-xiaomi-tv-adb-uninstall-user0` | `adb_uninstall_user0` | unspecified | `risky` | 13 | 9 | 2026-12-23 |
| `android-tv-xiaomi-tv-adb-disable` | `adb_disable` | Android 13, Android 14, HyperOS 2.0 | `conflict_flagged` | 40 | 38 | 2026-12-23 |
| `android-tv-xiaomi-tv-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 5 | 8 | 2026-12-23 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 32 | 37 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 291 | 53 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
