# Mi Box S

> Back to [index.md](../../index.md) | Platform: `android_tv` | Category: **TV** | Scope: `mi_box_s`

- **Brand:** xiaomi
- **Aliases:** Xiaomi Box S
- **Firmware families:** Android TV
- **Summary counts:** 36 settled-safe · 20 conflict-flagged · 34 do-not-touch · 11 procedures

## Safety Rules

- Always save a backup first: `adb shell pm list packages -e --user 0 > packages_before.txt`
- Prefer reversible `adb shell pm disable-user --user 0 <package>` over `pm uninstall`.
- Restore any disabled package with `adb shell pm enable --user 0 <package>`.
- Never treat a procedure as verified for a firmware version not listed in its `firmware_range`.

## Settled-Safe Packages (36)

| Package ID | Sources | Disable Command | Rollback Command |
|---|---:|---|---|
| `com.miui.player` | 4 | `adb shell pm disable-user --user 0 com.miui.player` | `adb shell pm enable --user 0 com.miui.player` |
| `com.miui.videoplayer` | 4 | `adb shell pm disable-user --user 0 com.miui.videoplayer` | `adb shell pm enable --user 0 com.miui.videoplayer` |
| `com.mi.globalbrowser` | 3 | `adb shell pm disable-user --user 0 com.mi.globalbrowser` | `adb shell pm enable --user 0 com.mi.globalbrowser` |
| `com.miui.android.fashiongallery` | 3 | `adb shell pm disable-user --user 0 com.miui.android.fashiongallery` | `adb shell pm enable --user 0 com.miui.android.fashiongallery` |
| `com.miui.cloudservice` | 3 | `adb shell pm disable-user --user 0 com.miui.cloudservice` | `adb shell pm enable --user 0 com.miui.cloudservice` |
| `com.miui.tv.analytics` | 3 | `adb shell pm disable-user --user 0 com.miui.tv.analytics` | `adb shell pm enable --user 0 com.miui.tv.analytics` |
| `com.xiaomi.statistic` | 3 | `adb shell pm disable-user --user 0 com.xiaomi.statistic` | `adb shell pm enable --user 0 com.xiaomi.statistic` |
| `com.miui.cloudbackup` | 2 | `adb shell pm disable-user --user 0 com.miui.cloudbackup` | `adb shell pm enable --user 0 com.miui.cloudbackup` |
| `com.miui.weather2` | 2 | `adb shell pm disable-user --user 0 com.miui.weather2` | `adb shell pm enable --user 0 com.miui.weather2` |
| `com.google.android.syncadapters.calendar` | 4 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.calendar` | `adb shell pm enable --user 0 com.google.android.syncadapters.calendar` |
| `com.android.providers.calendar` | 3 | `adb shell pm disable-user --user 0 com.android.providers.calendar` | `adb shell pm enable --user 0 com.android.providers.calendar` |
| `com.android.providers.contacts` | 3 | `adb shell pm disable-user --user 0 com.android.providers.contacts` | `adb shell pm enable --user 0 com.android.providers.contacts` |
| `com.google.android.music` | 3 | `adb shell pm disable-user --user 0 com.google.android.music` | `adb shell pm enable --user 0 com.google.android.music` |
| `com.android.cts.priv.ctsshim` | 2 | `adb shell pm disable-user --user 0 com.android.cts.priv.ctsshim` | `adb shell pm enable --user 0 com.android.cts.priv.ctsshim` |
| `com.android.providers.userdictionary` | 2 | `adb shell pm disable-user --user 0 com.android.providers.userdictionary` | `adb shell pm enable --user 0 com.android.providers.userdictionary` |
| `com.google.android.apps.docs` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.docs` | `adb shell pm enable --user 0 com.google.android.apps.docs` |
| `com.google.android.apps.maps` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.maps` | `adb shell pm enable --user 0 com.google.android.apps.maps` |
| `com.google.android.apps.photos` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.photos` | `adb shell pm enable --user 0 com.google.android.apps.photos` |
| `com.google.android.apps.tachyon` | 2 | `adb shell pm disable-user --user 0 com.google.android.apps.tachyon` | `adb shell pm enable --user 0 com.google.android.apps.tachyon` |
| `com.google.android.googlequicksearchbox` | 2 | `adb shell pm disable-user --user 0 com.google.android.googlequicksearchbox` | `adb shell pm enable --user 0 com.google.android.googlequicksearchbox` |
| `com.google.android.inputmethod.japanese` | 2 | `adb shell pm disable-user --user 0 com.google.android.inputmethod.japanese` | `adb shell pm enable --user 0 com.google.android.inputmethod.japanese` |
| `com.google.android.leanbacklauncher.recommendations` | 2 | `adb shell pm disable-user --user 0 com.google.android.leanbacklauncher.recommendations` | `adb shell pm enable --user 0 com.google.android.leanbacklauncher.recommendations` |
| `com.google.android.marvin.talkback` | 2 | `adb shell pm disable-user --user 0 com.google.android.marvin.talkback` | `adb shell pm enable --user 0 com.google.android.marvin.talkback` |
| `com.google.android.syncadapters.contacts` | 2 | `adb shell pm disable-user --user 0 com.google.android.syncadapters.contacts` | `adb shell pm enable --user 0 com.google.android.syncadapters.contacts` |
| `com.google.android.youtube` | 2 | `adb shell pm disable-user --user 0 com.google.android.youtube` | `adb shell pm enable --user 0 com.google.android.youtube` |
| `com.microsoft.skydrive` | 2 | `adb shell pm disable-user --user 0 com.microsoft.skydrive` | `adb shell pm enable --user 0 com.microsoft.skydrive` |
| `com.mitv.tvhome.mitvplus` | 2 | `adb shell pm disable-user --user 0 com.mitv.tvhome.mitvplus` | `adb shell pm enable --user 0 com.mitv.tvhome.mitvplus` |
| `com.samsung.android.bixby.agent` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.agent` | `adb shell pm enable --user 0 com.samsung.android.bixby.agent` |
| `com.samsung.android.bixby.service` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.service` | `adb shell pm enable --user 0 com.samsung.android.bixby.service` |
| `com.samsung.android.bixby.wakeup` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.bixby.wakeup` | `adb shell pm enable --user 0 com.samsung.android.bixby.wakeup` |
| `com.samsung.android.game.gamehome` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.game.gamehome` | `adb shell pm enable --user 0 com.samsung.android.game.gamehome` |
| `com.samsung.android.knox.analytics.uploader` | 2 | `adb shell pm disable-user --user 0 com.samsung.android.knox.analytics.uploader` | `adb shell pm enable --user 0 com.samsung.android.knox.analytics.uploader` |
| `com.sec.android.app.sbrowser` | 2 | `adb shell pm disable-user --user 0 com.sec.android.app.sbrowser` | `adb shell pm enable --user 0 com.sec.android.app.sbrowser` |
| `com.sony.dtv.osat.music` | 2 | `adb shell pm disable-user --user 0 com.sony.dtv.osat.music` | `adb shell pm enable --user 0 com.sony.dtv.osat.music` |
| `com.tcl.exhibit` | 2 | `adb shell pm disable-user --user 0 com.tcl.exhibit` | `adb shell pm enable --user 0 com.tcl.exhibit` |
| `com.tcl.ocean.instructions` | 2 | `adb shell pm disable-user --user 0 com.tcl.ocean.instructions` | `adb shell pm enable --user 0 com.tcl.ocean.instructions` |

## Conflict-Flagged Packages — Sources Disagree (20)

| Package ID | Effective Risk | Summary | Sources |
|---|---|---|---|
| `com.miui.msa.global` | `do_not_touch` | Caution: may affect Settings app access depending on firmware. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.miui.daemon` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://adbtoolkit.com/tutorials/how-to-debloat-xiaomi-hyperos) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.hybrid` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.account` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src3](https://gist.github.com/OpenGG/de41727b56a62ff21784b5e80670c9fc) |
| `com.xiaomi.mipicks` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src3](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.mi.globalminusscreen` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.mitv.milinkservice` | `risky` | Reported breakage: Home screen / launcher navigation, Chromecast / casting. | [src1](https://github.com/supreeth99/clean-your-tv/blob/main/examples/xiaomi-mi-box-s/debloat.txt) [src2](https://github.com/ccavus/mibox-debloat) |
| `com.mitv.tvhome.atv` | `risky` | Reported breakage: Home screen / launcher navigation, Chromecast / casting. | [src1](https://github.com/supreeth99/clean-your-tv/blob/main/examples/xiaomi-mi-box-s/debloat.txt) [src2](https://github.com/ccavus/mibox-debloat) |
| `com.mitv.tvhome.michannel` | `risky` | Reported breakage: Home screen / launcher navigation, Chromecast / casting. | [src1](https://github.com/supreeth99/clean-your-tv/blob/main/examples/xiaomi-mi-box-s/debloat.txt) [src2](https://github.com/ccavus/mibox-debloat) |
| `com.mitv.videoplayer` | `risky` | Reported breakage: Home screen / launcher navigation, Chromecast / casting. | [src1](https://github.com/supreeth99/clean-your-tv/blob/main/examples/xiaomi-mi-box-s/debloat.txt) [src2](https://github.com/ccavus/mibox-debloat) |
| `com.miui.bugreport` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.miservice` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.xiaomi.android.tvsetup.partnercustomizer` | `risky` | Caution: may affect Remote control / voice assistant depending on firmware. | [src1](https://cleanyourtv.tools/tvs/xiaomi/mi-box-s-2nd-gen) [src2](https://github.com/ccavus/mibox-debloat) |
| `com.xm.webcontent` | `risky` | Reported breakage: Home screen / launcher navigation, Chromecast / casting. | [src1](https://github.com/supreeth99/clean-your-tv/blob/main/examples/xiaomi-mi-box-s/debloat.txt) [src2](https://gist.github.com/OpenGG/de41727b56a62ff21784b5e80670c9fc) |
| `com.amazon.amazonvideo.livingroom` | `do_not_touch` | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) [src2](https://gist.github.com/alexander-danilenko/f0643eb1180912fa6243892bf7a1ca0b) [src3](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) |
| `com.google.android.tv.remote.service` | `risky` | Reported breakage: Remote control / voice assistant. | [src1](https://xdaforums.com/t/debloating-your-android-tv-over-adb-the-options-claude-code-codex-scripts-and-a-phone-only-app-tidytv.4805743) [src2](https://tvremotely.com/guides/undo-claude-code-tv-debloat) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.samsung.android.game.gos` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.samsung.android.samsungpass` | `risky` | Caution: optional component with firmware-dependent side effects. | [src1](https://adbtoolkit.com/tools/bloatware-database) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.sony.dtv.interactivetvutil` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.sony.dtv.webapi.core` | `risky` | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src2](https://reddit.com/r/bravia/comments/czuo7q) |

## Never-Touch / Bootloop Risk Packages (34)

| Package ID | Bootloop Reports | Warning | Sources |
|---|---:|---|---|
| `com.miui.msa.global` | 1 | Caution: may affect Settings app access depending on firmware. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) [src3](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) |
| `com.lbe.security.miui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.home` | 0 | Load-bearing system component affecting Home screen / launcher navigation; do not disable. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.powerkeeper` | 2 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securitycenter` | 3 | Bootloop or soft-brick risk reported after disabling. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src3](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.android.systemui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://gist.github.com/l1asis/b28037afeb2f628790c12a7f000cce33) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.updater` | 2 | Bootloop or brick risk reported; also impacts System OTA updates. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.google.android.partnersetup` | 1 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://cleanyourtv.tools/tvs/xiaomi/mi-box-s-2nd-gen) [src2](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.miui.global.packageinstaller` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securityadd` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.miui.securitycore` | 2 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.xiaomi.xmsf` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) [src2](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.android.phone` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.provision` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.android.settings` | 0 | Load-bearing system component affecting Settings app access; do not disable. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.gms` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.setupwizard` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://xiaomifirmware.com/guides-and-tips/debloat-hyperos-adb-safe-list-no-root) |
| `com.google.android.tungsten.setupwraith` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://cleanyourtv.tools/tvs/xiaomi/mi-box-s-2nd-gen) |
| `com.miui.wmsvc` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity. | [src1](https://xiaomifirmware.com/guides-and-tips/xiaomi-system-apps-explained-hyperos-packages) |
| `com.amazon.amazonvideo.livingroom` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) [src2](https://gist.github.com/alexander-danilenko/f0643eb1180912fa6243892bf7a1ca0b) [src3](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) |
| `com.android.vending` | 0 | Load-bearing system component affecting Home screen / launcher navigation, App store / updates; do not disable. | [src1](https://gist.github.com/ppcamp/fee4c63d18bbb1957674d72c006f36b3) [src2](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) [src3](https://android.stackexchange.com/questions/56620/enable-and-disable-system-apps-via-adb) |
| `com.google.android.inputmethod.latin` | 0 | Load-bearing system component affecting On-screen keyboard input; do not disable. | [src1](https://xdaforums.com/t/guide-debloat-remove-stock-miui-apps-without-root-or-bootloader.3875258) [src2](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) [src3](https://reddit.com/r/bravia/comments/czuo7q) |
| `com.advert.tv` | 0 | Load-bearing system component affecting Wi-Fi / network connectivity, Home screen / launcher navigation; do not disable. | [src1](https://github.com/bhagyarajbheesetty/tvdebloat) |
| `com.amazon.tv.launcher` | 0 | Load-bearing system component affecting Settings app access, Home screen / launcher navigation; do not disable. | [src1](https://github.com/jannikloehr/debloatfiretv) |
| `com.android.incallui` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://adbtoolkit.com/tools/bloatware-database) |
| `com.android.providers.downloads` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://dev.to/agentcreations/debloating-an-android-tv-device-over-adb-and-the-four-things-that-waste-an-evening-2n48) |
| `com.android.tv.settings` | 0 | Load-bearing system component affecting Settings app access, Chromecast / casting; do not disable. | [src1](https://xdaforums.com/t/wip-de-bloating-the-chromecast-with-google-tv-lets-get-rid-of-those-ads.4178723) |
| `com.ansub.tvhome` | 1 | Bootloop or soft-brick risk reported after disabling. | [src1](https://github.com/ansub/tv-detox/issues/14) |
| `com.google.android.gsf` | 0 | Load-bearing system component affecting Remote control / voice assistant; do not disable. | [src1](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.samsung.android.kgclient` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://xdaforums.com/t/how-to-debloat-adb-the-ultimate-adb-debloating-thread-for-the-s20-u-series.4089089) |
| `com.sony.dtv.irbservice` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `com.sony.dtv.privacypolicy` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `com.sony.dtv.tvx` | 0 | Marked load-bearing / do-not-disable by community evidence. | [src1](https://avsforum.com/threads/sony-a80-90j-google-tv-10-process-debloat-list.3221239) |
| `in.startv.hotstar` | 1 | Bootloop or brick risk reported; also impacts Wi-Fi / network connectivity, Home screen / launcher navigation. | [src1](https://github.com/ansub/tv-detox/issues/14) |

## Structured Procedures (11)

| Slug | Method | Firmware Range | Risk | Safe Pkgs | Never-Touch | Verified |
|---|---|---|---|---:|---:|---|
| `android-tv-mi-box-s-launcher-replace` | `launcher_replace` | Android TV 9, HyperOS 2 | `safe` | 1 | 3 | 2026-12-23 |
| `android-tv-mi-box-s-adb-disable` | `adb_disable` | Android TV 9, Google TV 11, HyperOS 2 | `conflict_flagged` | 22 | 32 | 2026-12-23 |
| `android-tv-mi-box-s-ad-telemetry-removal` | `ad_telemetry_removal` | Android 12, Android TV 9, Google TV 11 | `conflict_flagged` | 9 | 6 | 2026-12-23 |
| `android-tv-mi-box-s-adb-uninstall-user0` | `adb_uninstall_user0` | Android TV 9 | `conflict_flagged` | 50 | 4 | 2026-12-23 |
| `android-tv-mi-box-s-rollback` | `rollback` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-adb-disable` | `adb_disable` | Android 10, Android 11 | `risky` | 44 | 25 | 2026-12-23 |
| `android-tv-all-ad-telemetry-removal` | `ad_telemetry_removal` | Android 11 | `safe` | 3 | 3 | 2026-12-23 |
| `android-tv-all-launcher-replace` | `launcher_replace` | Android 10, Fire OS 7, Fire OS 8 | `safe` | 6 | 7 | 2026-12-23 |
| `android-tv-all-adb-uninstall-user0` | `adb_uninstall_user0` | Android 10 | `conflict_flagged` | 318 | 26 | 2026-12-23 |
| `android-tv-all-recovery` | `recovery` | unspecified | `do_not_touch` | 0 | 1 | 2026-12-23 |
| `android-tv-all-rollback` | `rollback` | Android 13 | `do_not_touch` | 0 | 2 | 2026-12-23 |
