# Philips Android TV

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `philips_android_tv`

- **Brand:** philips
- **Aliases:** Philips Smart TV, Philips Google TV, MediaTek MT5861, MediaTek MT5890, MediaTek MT5895, MediaTek MT9676, PH0M_EA_T32, PH1M_EA_9970A, PH1M_WW_9972, QM16XE_F, QM16XE_U, Skyworth SW10_Philips, TP Vision QM163E, TP Vision QM164E, TP Vision TPM171E, TPV EBONY_V560, philips 24na 4k, philips 32pfs6402
- **Firmware families:** Android TV 9, Android TV 11, Android TV 12
- **Summary counts:** 185 settled-safe · 86 conflict-flagged · 86 do-not-touch · 7 procedures · 27 tested CleanYourTV models
- **Manual & recovery guide:** [Philips Android TV manual](../manuals/philips.md) · [Official doc](https://www.documents.philips.com/assets/20230824/28204655f9c74ceea09db068004c5a25.pdf)

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (185)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `org.droidtv.nettvrecommender` | 17 | `adb shell pm disable-user --user 0 org.droidtv.nettvrecommender` | `adb shell pm enable --user 0 org.droidtv.nettvrecommender` |
| `org.droidtv.recommendation` | 9 | `adb shell pm disable-user --user 0 org.droidtv.recommendation` | `adb shell pm enable --user 0 org.droidtv.recommendation` |
| `com.google.android.tvtutorials` | 7 | `adb shell pm disable-user --user 0 com.google.android.tvtutorials` | `adb shell pm enable --user 0 com.google.android.tvtutorials` |
| `com.google.android.leanbacklauncher.recommendations` | 6 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `tv.inscape.tvclient.inscapeacr` | 6 | `adb shell pm disable-user --user 0 tv.inscape.tvclient.inscapeacr` | `adb shell pm enable --user 0 tv.inscape.tvclient.inscapeacr` |
| `com.android.adservices.api` | 5 | `adb shell pm disable-user --user 0 com.android.adservices.api` | `adb shell pm enable --user 0 com.android.adservices.api` |
| `com.opera.sdk.example` | 5 | `adb shell pm disable-user --user 0 com.opera.sdk.example` | `adb shell pm enable --user 0 com.opera.sdk.example` |
| `com.tpv.nftgallery` | 5 | `adb shell pm disable-user --user 0 com.tpv.nftgallery` | `adb shell pm enable --user 0 com.tpv.nftgallery` |
| `tv.samba.ssm` | 5 | `adb shell pm disable-user --user 0 tv.samba.ssm` | `adb shell pm enable --user 0 tv.samba.ssm` |
| `android.autoinstalls.config.tpv.device` | 4 | `adb shell pm disable-user --user 0 android.autoinstalls.config.tpv.device` | `adb shell pm enable --user 0 android.autoinstalls.config.tpv.device` |
| `org.droidtv.control4UcService` | 4 | `adb shell pm disable-user --user 0 org.droidtv.control4UcService` | `adb shell pm enable --user 0 org.droidtv.control4UcService` |
| `org.droidtv.control4adapterservice` | 4 | `adb shell pm disable-user --user 0 org.droidtv.control4adapterservice` | `adb shell pm enable --user 0 org.droidtv.control4adapterservice` |
| `org.droidtv.control4sddp` | 4 | `adb shell pm disable-user --user 0 org.droidtv.control4sddp` | `adb shell pm enable --user 0 org.droidtv.control4sddp` |
| `org.droidtv.nettvapp1984` | 4 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp1984` | `adb shell pm enable --user 0 org.droidtv.nettvapp1984` |
| `org.droidtv.nettvapp4932` | 4 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp4932` | `adb shell pm enable --user 0 org.droidtv.nettvapp4932` |
| `com.gameloft.android.HEP.GloftANHP` | 3 | `adb shell pm disable-user --user 0 com.gameloft.android.HEP.GloftANHP` | `adb shell pm enable --user 0 com.gameloft.android.HEP.GloftANHP` |
| `io.mimi.tvapp` | 3 | `adb shell pm disable-user --user 0 io.mimi.tvapp` | `adb shell pm enable --user 0 io.mimi.tvapp` |
| `org.droidtv.matter` | 3 | `adb shell pm disable-user --user 0 org.droidtv.matter` | `adb shell pm enable --user 0 org.droidtv.matter` |
| `org.droidtv.nettvapp3814` | 3 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp3814` | `adb shell pm enable --user 0 org.droidtv.nettvapp3814` |
| `org.droidtv.nettvapp4768` | 3 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp4768` | `adb shell pm enable --user 0 org.droidtv.nettvapp4768` |
| `org.droidtv.nettvapp4771` | 3 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp4771` | `adb shell pm enable --user 0 org.droidtv.nettvapp4771` |
| `org.droidtv.nettvapp5225` | 3 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp5225` | `adb shell pm enable --user 0 org.droidtv.nettvapp5225` |
| `android.autoinstalls.config.google.gtvpai` | 2 | `adb shell pm disable-user --user 0 android.autoinstalls.config.google.gtvpai` | `adb shell pm enable --user 0 android.autoinstalls.config.google.gtvpai` |
| `com.Smartdevice.emanual` | 2 | `adb shell pm disable-user --user 0 com.Smartdevice.emanual` | `adb shell pm enable --user 0 com.Smartdevice.emanual` |
| `com.google.android.sss` | 2 | `adb shell pm disable-user --user 0 com.google.android.sss` | `adb shell pm enable --user 0 com.google.android.sss` |
| `com.google.android.tv.bugreportsender` | 2 | `adb shell pm disable-user --user 0 com.google.android.tv.bugreportsender` | `adb shell pm enable --user 0 com.google.android.tv.bugreportsender` |
| `com.media.playcast.PHILIPS.MTK` | 2 | `adb shell pm disable-user --user 0 com.media.playcast.PHILIPS.MTK` | `adb shell pm enable --user 0 com.media.playcast.PHILIPS.MTK` |
| `com.smartdevice.aftersale` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.aftersale` | `adb shell pm enable --user 0 com.smartdevice.aftersale` |
| `com.smartdevice.leanbacklauncher.customizer` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.leanbacklauncher.customizer` | `adb shell pm enable --user 0 com.smartdevice.leanbacklauncher.customizer` |
| `com.smartdevice.recordactivation` | 2 | `adb shell pm disable-user --user 0 com.smartdevice.recordactivation` | `adb shell pm enable --user 0 com.smartdevice.recordactivation` |
| `org.droidtv.dms` | 2 | `adb shell pm disable-user --user 0 org.droidtv.dms` | `adb shell pm enable --user 0 org.droidtv.dms` |
| `org.droidtv.nettvapp3463` | 2 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp3463` | `adb shell pm enable --user 0 org.droidtv.nettvapp3463` |
| `org.droidtv.nettvapp3983` | 2 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp3983` | `adb shell pm enable --user 0 org.droidtv.nettvapp3983` |
| `org.droidtv.nettvapp5245` | 2 | `adb shell pm disable-user --user 0 org.droidtv.nettvapp5245` | `adb shell pm enable --user 0 org.droidtv.nettvapp5245` |
| `com.android.htmlviewer` | 15 | `adb shell pm disable-user --user 0 com.android.htmlviewer` | `adb shell pm enable --user 0 com.android.htmlviewer` |
| `com.android.cts.priv.ctsshim` | 12 | `adb shell pm disable-user --user 0 com.android.cts.priv.ctsshim` | `adb shell pm enable --user 0 com.android.cts.priv.ctsshim` |
| `com.android.cts.ctsshim` | 11 | `adb shell pm disable-user --user 0 com.android.cts.ctsshim` | `adb shell pm enable --user 0 com.android.cts.ctsshim` |
| `tv.anoki.acr.controller` | 9 | `adb shell pm disable-user --user 0 tv.anoki.acr.controller` | `adb shell pm enable --user 0 tv.anoki.acr.controller` |
| `com.android.gallery3d` | 8 | `adb shell pm disable-user --user 0 com.android.gallery3d` | `adb shell pm enable --user 0 com.android.gallery3d` |
| `com.vestel.vestelreporter` | 7 | `adb shell pm disable-user --user 0 com.vestel.vestelreporter` | `adb shell pm enable --user 0 com.vestel.vestelreporter` |

_Showing top 40 of 185. Query `data/grabb.db` or use MCP tool `get_verified_procedure` for the full list._

## Conflict-Flagged Packages — Sources Disagree (86)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `org.droidtv.amazonalexa` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pos9002/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat-55pus7363.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat.txt) |
| `com.amazon.amazonvideo.livingroom` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pos9002/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat.txt) |
| `org.droidtv.nettvregistration` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pud7406/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat-55pus7363.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-75pus8303/debloat.txt) |
| `org.droidtv.dlna` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50puf7099-t3/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat-55pus7363.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-77oled810/debloat.txt) |
| `org.droidtv.nettvapp1814` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pus9435/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-75pus8303/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) |
| `com.apple.atve.androidtv.appletv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled807/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled907/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) |
| `org.droidtv.ipcontrol` | `risky` | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled807/debloat.txt) |
| `com.google.android.youtube.tv` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled907/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pus8102/debloat-65pus8602.txt) |
| `com.mediatek.dialservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) |
| `com.spotify.tv.android` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled820/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta7/debloat.txt) |
| `com.disney.disneyplus` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled820/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) |
| `org.droidtv.oemtabprovider` | `risky` | Caution: may affect Home screen / launcher navigation depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-77oled810/debloat.txt) |
| `tv.mopa.ginga` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled908/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) |
| `com.google.android.tts` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pud7406/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) |
| `com.mediatek.partner.airplay_sys` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) |
| `com.netflix.tokenmanager` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled820/debloat.txt) |
| `org.droidtv.nettvapp1815` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled907/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-32pfs6402/debloat.txt) |
| `org.droidtv.sunrise` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled908/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) |
| `org.obs.mhegservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta1/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) |
| `tv.twitch.android.app` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) |
| `com.mediatek.androidbox` | `risky` | Caution: may affect Chromecast / casting depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/artel-43d1200b/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/turbo-x-40as60t/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) |
| `com.android.toofifi` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/magcubic-hy300-pro-plus/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-l018/debloat.txt) |
| `com.ecloud.emedia` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hikeen-smart-rtd285o/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) |
| `com.android.localtransport` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kivi-65u710kb/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.android.nfx` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/lyncast-x3aq/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.android.wallpapercropper` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/nonete-portable-projector-h726/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/chihi-hx-p30/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/portronics-beem-470/debloat.txt) |
| `com.cbs.ca` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tim-timvision-box-dwt765ti/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hitachi-65qledsm20/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/tim-timvision-box-uzw4010tim/debloat.txt) |
| `com.cvte.fac.menu` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/kagis-4k-android-tv-yeongdeungpo/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/oppo-k9-55-oppocnm632/debloat.txt) |
| `com.cvte.tv.ucservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/xvision-50xyu765/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/challenger-32t22bt/debloat.txt) |
| `com.droidlogic.miracast` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/vision-2024vision43stv/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/btv-b11/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/hotack-smart2kpjt/debloat.txt) |

## Never-Touch / Bootloop Risk Packages (86)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.google.android.partnersetup` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-32pfs6402/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pud7406/debloat.txt) |
| `com.google.android.tungsten.setupwraith` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled707/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) |
| `org.droidtv.eum` | 0 | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pud7406/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50puf7099-t3/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) |
| `org.droidtv.nettvapp3093` | 0 | Caution: optional component with firmware-dependent side effects. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55pus7503/debloat-55pus7363.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pus8102/debloat-65pus8602.txt) |
| `com.easy.oad` | 1 | Load-bearing system component affecting Chromecast / casting; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled807/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-75pus8303/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta7/debloat.txt) |
| `com.mediatek.tis` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) |
| `org.droidtv.hdmiService` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-32pfs6402/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) |
| `org.droidtv.tunerservice` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-32pfs6402/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) |
| `org.droidtv.zapster` | 0 | Load-bearing system component affecting HDMI-CEC control; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-32pfs6402/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-49pus6561/debloat.txt) |
| `android.ext.services` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50puf7099-t3/debloat.txt) |
| `com.android.tv.ota` | 1 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta7/debloat.txt) |
| `com.android.tv.settings` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta7/debloat.txt) |
| `com.cltv.hybrid` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) |
| `com.cltv.mal` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) |
| `com.dsi.ant.plugins.antplus` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled706/debloat.txt) |
| `com.mediatek.dtv.tvinput.atsctuner` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-24na-4k/debloat.txt) |
| `com.mediatek.tv.service` | 0 | Core Android or TV middleware package; never disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pqt8169/debloat.txt) |
| `com.mediatek.wwtv.tvcenter` | 1 | Bootloop or brick risk reported; also impacts HDMI-CEC control. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pqt8169/debloat.txt) |
| `com.realtek.systemservice` | 1 | Bootloop or brick risk reported; also impacts Home screen / launcher navigation. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-r8g-google-tv/debloat.txt) |
| `com.realtek.tv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-r8g-google-tv/debloat.txt) |
| `com.realtek.tv.atsc` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-r8g-google-tv/debloat.txt) |
| `com.realtek.tv.atv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-r8g-google-tv/debloat.txt) |
| `com.realtek.tv.passthrough` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-r8g-google-tv/debloat.txt) |
| `com.tvp.vodtv.tv` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled706/debloat.txt) |
| `com.vewd.core.browserui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-50pus8517/debloat.txt) |
| `org.droidtv.ambiair` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pus9435/debloat.txt) |
| `org.droidtv.ambihuecommon` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65pus9435/debloat.txt) |
| `org.droidtv.icp` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-google-tv-ta7/debloat.txt) |
| `org.droidtv.leanbackcustomizer` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled907/debloat.txt) |
| `org.droidtv.tv.playFiAudioService` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled708/debloat.txt) |
| `org.droidtv.xtvsystem` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-65oled907/debloat.txt) |
| `uk.co.freeview.mdsclient` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/philips-55oled707/debloat.txt) |
| `com.android.vending` | 0 | Load-bearing system component affecting Home screen / launcher navigation, App store / updates; do not disable. | [src1](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) [src3](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.cvte.tv.setting` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://github.com/Gathin23/cleanyourtv/blob/main/examples/koryo-smart-tv-hi3751v553/debloat.txt) [src2](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sankey-smart-tv-hi3751v350/debloat.txt) [src3](https://github.com/Gathin23/cleanyourtv/blob/main/examples/sber-salute-tv-pb766/debloat.txt) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |

## Structured Procedures (7)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `cytv-android-tv-philips-android-tv-adb-disable` | `adb_disable` | Android 11, Android TV 11, Android TV 12 | `caution` | 118 | 76 | 2026-12-24 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 38 | 31 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 5 | 8 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 306 | 38 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
