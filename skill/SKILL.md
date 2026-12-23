---
name: grabb
description: Audit TV and phone ADB debloat lists for conflicts, bootloop risks, and safe reversible rollback scripts before touching any device.
---

# grabb — Safe TV & Phone Debloat Guardrail

Follow these steps whenever a user wants to debloat, remove ads/telemetry, replace a launcher, or run ADB `pm disable-user` / `pm uninstall` commands on an Android TV, Google TV, Fire TV, Samsung One UI, or Xiaomi HyperOS/MIUI device:

1. **Never run or recommend a debloat list blindly** — even if copied from Reddit, XDA, GitHub, YouTube, or another AI prompt.
2. **Identify the exact model first**: Call `identify_device` with the user's brand, model, and OS/firmware version to resolve the canonical device scope and known pitfalls.
3. **Audit every package before touching the device**: Call `check_debloat_list` with the device, firmware, and the full candidate list (raw `adb shell pm ...` scripts or `pm list packages` dumps work directly).
4. **Block unsafe and conflicted packages**:
   - Refuse to disable any package marked `never_touch` (`do_not_touch`) or `conflict_flagged` (`unresolved_conflict`).
   - Show the user **why** (the exact breakage/bootloop warning or both disagreeing source URLs).
   - Clearly label any `unverified: true` single-source package as uncorroborated.
5. **Use reversible commands with paired rollback**:
   - Prefer `pm disable-user --user 0 <pkg>` over `pm uninstall --user 0 <pkg>`.
   - Always save `adb shell pm list packages -e --user 0 > packages_before.txt` first.
   - If `GRABB_API_KEY` is available, call `get_verified_procedure` and `generate_safe_script` (dry-run by default + paired `rollback.sh`). Otherwise use `get_safe_basics`.
6. **Close the feedback loop**: After the user applies changes and tests Wi-Fi, Settings, launcher, remote/gestures, notifications, and reboot, ask whether it **worked**, **broke something**, or **bricked/bootlooped**, then call `report_outcome` (always free) so the database updates immediately.
