# Nvidia Shield TV

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `nvidia_shield_tv`

- **Brand:** nvidia
- **Aliases:** Shield TV
- **Firmware families:** Android TV
- **Summary counts:** 176 settled-safe · 77 conflict-flagged · 64 do-not-touch · 9 procedures · 4 tested CleanYourTV models
- **Manual & recovery guide:** [NVIDIA Shield TV manual](../manuals/nvidia.md) · [Official doc](https://www.nvidia.com/en-us/shield/support/shield-tv/)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (176)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `android.autoinstalls.config.nvidia` | 6 | `adb shell pm disable-user --user 0 android.autoinstalls.config.nvidia` | `adb shell pm enable --user 0 android.autoinstalls.config.nvidia` |
| `com.nvidia.stats` | 6 | `adb shell pm disable-user --user 0 com.nvidia.stats` | `adb shell pm enable --user 0 com.nvidia.stats` |
| `com.nvidia.tegrazone3` | 6 | `adb shell pm disable-user --user 0 com.nvidia.tegrazone3` | `adb shell pm enable --user 0 com.nvidia.tegrazone3` |
| `com.nvidia.diagtools` | 5 | `adb shell pm disable-user --user 0 com.nvidia.diagtools` | `adb shell pm enable --user 0 com.nvidia.diagtools` |
| `com.android.cts.ctsshim` | 4 | `adb shell pm disable-user --user 0 com.android.cts.ctsshim` | `adb shell pm enable --user 0 com.android.cts.ctsshim` |
| `com.android.gallery3d` | 4 | `adb shell pm disable-user --user 0 com.android.gallery3d` | `adb shell pm enable --user 0 com.android.gallery3d` |
| `com.nvidia.factorysyschecker` | 4 | `adb shell pm disable-user --user 0 com.nvidia.factorysyschecker` | `adb shell pm enable --user 0 com.nvidia.factorysyschecker` |
| `com.nvidia.shield.beta` | 4 | `adb shell pm disable-user --user 0 com.nvidia.shield.beta` | `adb shell pm enable --user 0 com.nvidia.shield.beta` |
| `com.nvidia.shield.welcome` | 4 | `adb shell pm disable-user --user 0 com.nvidia.shield.welcome` | `adb shell pm enable --user 0 com.nvidia.shield.welcome` |
| `com.android.cts.priv.ctsshim` | 3 | `adb shell pm disable-user --user 0 com.android.cts.priv.ctsshim` | `adb shell pm enable --user 0 com.android.cts.priv.ctsshim` |
| `com.android.dynsystem` | 3 | `adb shell pm disable-user --user 0 com.android.dynsystem` | `adb shell pm enable --user 0 com.android.dynsystem` |
| `com.nvidia.developerwidget` | 3 | `adb shell pm disable-user --user 0 com.nvidia.developerwidget` | `adb shell pm enable --user 0 com.nvidia.developerwidget` |
| `com.nvidia.factory` | 3 | `adb shell pm disable-user --user 0 com.nvidia.factory` | `adb shell pm enable --user 0 com.nvidia.factory` |
| `com.nvidia.tegraprofiler.security` | 3 | `adb shell pm disable-user --user 0 com.nvidia.tegraprofiler.security` | `adb shell pm enable --user 0 com.nvidia.tegraprofiler.security` |
| `com.android.hotspot2.osulogin` | 2 | `adb shell pm disable-user --user 0 com.android.hotspot2.osulogin` | `adb shell pm enable --user 0 com.android.hotspot2.osulogin` |
| `com.imdbtv.livingroom` | 2 | `adb shell pm disable-user --user 0 com.imdbtv.livingroom` | `adb shell pm enable --user 0 com.imdbtv.livingroom` |
| `com.android.htmlviewer` | 15 | `adb shell pm disable-user --user 0 com.android.htmlviewer` | `adb shell pm enable --user 0 com.android.htmlviewer` |
| `com.android.providers.calendar` | 13 | `adb shell pm disable-user --user 0 com.android.providers.calendar` | `adb shell pm enable --user 0 com.android.providers.calendar` |
| `com.google.android.leanbacklauncher.recommendations` | 10 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `com.google.android.tv.bugreportsender` | 9 | `adb shell pm disable-user --user 0 com.google.android.tv.bugreportsender` | `adb shell pm enable --user 0 com.google.android.tv.bugreportsender` |
| `tv.anoki.acr.controller` | 9 | `adb shell pm disable-user --user 0 tv.anoki.acr.controller` | `adb shell pm enable --user 0 tv.anoki.acr.controller` |
| `com.vestel.vestelreporter` | 7 | `adb shell pm disable-user --user 0 com.vestel.vestelreporter` | `adb shell pm enable --user 0 com.vestel.vestelreporter` |
| `com.zeasn.services.general` | 7 | `adb shell pm disable-user --user 0 com.zeasn.services.general` | `adb shell pm enable --user 0 com.zeasn.services.general` |
| `com.android.egg` | 6 | `adb shell pm disable-user --user 0 com.android.egg` | `adb shell pm enable --user 0 com.android.egg` |
| `com.android.providers.userdictionary` | 6 | `adb shell pm disable-user --user 0 com.android.providers.userdictionary` | `adb shell pm enable --user 0 com.android.providers.userdictionary` |
| `com.vestel.tv.speedup` | 6 | `adb shell pm disable-user --user 0 com.vestel.tv.speedup` | `adb shell pm enable --user 0 com.vestel.tv.speedup` |
| `android.autoinstalls.config.JVC` | 5 | `adb shell pm disable-user --user 0 android.autoinstalls.config.JVC` | `adb shell pm enable --user 0 android.autoinstalls.config.JVC` |
| `com.android.providers.contacts` | 5 | `adb shell pm disable-user --user 0 com.android.providers.contacts` | `adb shell pm enable --user 0 com.android.providers.contacts` |
| `com.android.settings.intelligence` | 5 | `adb shell pm disable-user --user 0 com.android.settings.intelligence` | `adb shell pm enable --user 0 com.android.settings.intelligence` |
| `com.android.wallpaper.livepicker` | 5 | `adb shell pm disable-user --user 0 com.android.wallpaper.livepicker` | `adb shell pm enable --user 0 com.android.wallpaper.livepicker` |
| `com.cvte.tv.pictorial` | 5 | `adb shell pm disable-user --user 0 com.cvte.tv.pictorial` | `adb shell pm enable --user 0 com.cvte.tv.pictorial` |
| `com.cvte.tv.steward` | 5 | `adb shell pm disable-user --user 0 com.cvte.tv.steward` | `adb shell pm enable --user 0 com.cvte.tv.steward` |
| `com.htc.storeos` | 5 | `adb shell pm disable-user --user 0 com.htc.storeos` | `adb shell pm enable --user 0 com.htc.storeos` |
| `com.mediatek.tv.freeviewplay` | 5 | `adb shell pm disable-user --user 0 com.mediatek.tv.freeviewplay` | `adb shell pm enable --user 0 com.mediatek.tv.freeviewplay` |
| `com.vestel.smartlogger` | 5 | `adb shell pm disable-user --user 0 com.vestel.smartlogger` | `adb shell pm enable --user 0 com.vestel.smartlogger` |
| `com.android.browser` | 4 | `adb shell pm disable-user --user 0 com.android.browser` | `adb shell pm enable --user 0 com.android.browser` |
| `com.android.dreams.phototable` | 4 | `adb shell pm disable-user --user 0 com.android.dreams.phototable` | `adb shell pm enable --user 0 com.android.dreams.phototable` |
| `com.android.printservice.recommendation` | 4 | `adb shell pm disable-user --user 0 com.android.printservice.recommendation` | `adb shell pm enable --user 0 com.android.printservice.recommendation` |
| `com.apps.channels` | 4 | `adb shell pm disable-user --user 0 com.apps.channels` | `adb shell pm enable --user 0 com.apps.channels` |
| `com.apps.eshow` | 4 | `adb shell pm disable-user --user 0 com.apps.eshow` | `adb shell pm enable --user 0 com.apps.eshow` |

_Showing top 40 of 176. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (77)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.google.android.youtube.tvmusic` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2019/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src3](https://debloattv.com/android-tv-debloat) |
| `com.google.android.backdrop` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src2](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2019/debloat.txt) |
| `com.netflix.ninja` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2019/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src3](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.amazon.amazonvideo.livingroom` | `risky` | Caution: may affect App store / updates depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src2](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.nvidia.osc` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2017/debloat.txt) |
| `com.nvidia.shield.smbserver` | `risky` | Caution: may affect Wi-Fi / network connectivity depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-pro-2019/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2019/debloat.txt) |
| `com.google.android.tts` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/walton-gsmart-2ktv/debloat.txt) [src2](https://gist.github.com/alexander-danilenko/f0643eb1180912fa6243892bf7a1ca0b) [src3](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `mediatek.factorymenu.ui` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/cecotec-shandao/debloat-turbo-x-txv-au4395smt.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/mediatek-m7332/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/turbo-x-40as60t/debloat.txt) |
| `com.mediatek.androidbox` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-43d1200b/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/turbo-x-40as60t/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) |
| `com.android.toofifi` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/magcubic-hy300-pro-plus/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-l018/debloat.txt) |
| `com.ecloud.emedia` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hikeen-smart-rtd285o/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) |
| `com.mediatek.android.leanbacklauncher.partnercustomizer` | `do_not_touch` | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/grundig-kunyang/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prosonic-bodrum-finch/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/continental-edison-celed50sav222b6/debloat.txt) |
| `com.realtek.leanbacklauncher.partnercustomizer` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/compac-atv-r2/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/asus-m1g/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/master-g-mga3200/debloat.txt) |
| `com.android.localtransport` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kivi-65u710kb/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.android.nfx` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/lyncast-x3aq/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.android.wallpapercropper` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/chihi-hx-p30/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.cbs.ca` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tim-timvision-box-dwt765ti/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hitachi-65qledsm20/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tim-timvision-box-uzw4010tim/debloat.txt) |
| `com.cvte.fac.menu` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kagis-4k-android-tv-yeongdeungpo/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/oppo-k9-55-oppocnm632/debloat.txt) |
| `com.cvte.tv.ucservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) |
| `com.droidlogic.miracast` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/vision-2024vision43stv/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/btv-b11/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-smart2kpjt/debloat.txt) |
| `com.droidlogic.updater` | `risky` | Caution: may affect System OTA updates depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-smart2kpjt/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/telesystem-ont2hd/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart2ktvse/debloat.txt) |
| `com.ecloud.eairplay` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hikeen-smart-rtd285o/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) |
| `com.ecloud.eshare.server` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hikeen-smart-rtd285o/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) |
| `com.google.android.apps.searchlite.overlay` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/chihi-hx-p30/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.mphotool.airplay` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/magcubic-hy300-pro-plus/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-l018/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) |
| `com.mphotool.dlna` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/magcubic-hy300-pro-plus/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-l018/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) |
| `com.rtk.android.miracast` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/glofiish-ix40/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hikeen-smart-rtd285o/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/seleco-tv39020hda9smart/debloat.txt) |
| `com.salute.star` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-t5d/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-at30a6/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-pb766/debloat.txt) |
| `com.screenshare.platform` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-at30a6/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-t5d/debloat.txt) |
| `com.softwinner.provision` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/chihi-hx-p30/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tanix-tx6s/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (64)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.tvrecommendations` | 0 | Caution: optional component with firmware-dependent side effects. | [src1](https://debloattv.com/android-tv-debloat) [src2](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2017/debloat.txt) |
| `com.google.android.partnersetup` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nvidia-shield-tv-2019/debloat.txt) |
| `com.android.location.fused` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.android.se` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://debloattv.com/nvidia-shield-tv) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Settings app access; do not disable. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.android.vending` | 0 | Load-bearing system component affecting App store / updates; do not disable. | [src1](https://xdaforums.com/t/debloat.4695673) |
| `com.google.android.gms` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.google.android.tungsten.setupwraith` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/bharvey88/c211c6ca1d9e5f1379b204bf75067275) |
| `com.mediatek.wwtv.tvcenter` | 0 | Load-bearing system component affecting Settings app access, HDMI-CEC control; do not disable. | [src1](https://debloattv.com/android-tv-debloat) |
| `com.cvte.tv.setting` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-pb766/debloat.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.mediatek.tv.service` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/cecotec-shandao/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hitachi-65qledsm20/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kagis-4k-android-tv-yeongdeungpo/debloat.txt) |
| `com.cvte.tvservice` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) |
| `com.mediatek.android.leanbacklauncher.partnercustomizer` | 2 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/grundig-kunyang/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/prosonic-bodrum-finch/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/continental-edison-celed50sav222b6/debloat.txt) |
| `com.cvte.license.at` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/oppo-k9-55-oppocnm632/debloat.txt) |
| `com.cvte.tv.api.impl` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/vision-2024vision43stv/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) |
| `com.cvte.tv.launcher.space` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/vision-2024vision43stv/debloat.txt) |
| `com.advert.tv` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/bhagyarajbheesetty/tvdebloat) |
| `com.airoha.btd` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/marq-4k-android-tv/debloat.txt) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jannikloehr/debloatfiretv) |
| `com.android.devicelockcontroller` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/cecotec-shandao/debloat.txt) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.providers.downloads` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.ansub.tvhome` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ansub/tv-detox/issues/14) |
| `com.apps.atv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/haam-hm4k75s11tnd/debloat.txt) |
| `com.apps.dtv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/haam-hm4k75s11tnd/debloat.txt) |
| `com.apps.livetv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/haam-hm4k75s11tnd/debloat.txt) |
| `com.apps.smartkey` | 0 | Load-bearing system component affecting Remote control / voice assistant, On-screen keyboard input; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/master-g-mga3200/debloat.txt) |
| `com.cvte.tv.androidsetting` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) |
| `com.cvte.tv.at` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kagis-4k-android-tv-yeongdeungpo/debloat.txt) |
| `com.cvte.tv.globalui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) |
| `com.cvte.tv.launcher.fall` | 0 | Load-bearing system component affecting Home screen / launcher navigation, Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) |

## Structured Procedures (9)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-tv-nvidia-shield-tv-adb-disable` | `adb_disable` | Android 11, Android TV 11 | `risky` | 24 | 17 | 2026-12-23 |
| `android-tv-nvidia-shield-tv-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 1 | 0 | 2026-12-23 |
| `android-tv-nvidia-shield-tv-launcher-replace` | `launcher_replace` | Android 11, Android TV 11 | `do_not_touch` | 0 | 4 | 2026-12-23 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 38 | 31 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 5 | 8 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 306 | 38 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
