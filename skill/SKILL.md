---
name: grabb
description: Open-source, repo-synced TV and phone ADB debloat safety checker, CleanYourTV model index, official OEM manuals & recovery guide, and troubleshooting KB. Audits package lists for source conflicts and bootloop risks, generates reversible rollback scripts, and submits PRs for improvements or breakage reports.
---

# grabb — Open-Source TV & Phone Debloat Safety Skill

**Repo:** `https://github.com/virajshoor/grabb` (100% free, local SQLite database, zero API keys, zero cloud servers).

## 1. Install & Keep Updated From the Repo

If `grabb` is not installed locally yet, clone and build it once (default path `~/.grabb`):

```bash
git clone https://github.com/virajshoor/grabb.git ~/.grabb
cd ~/.grabb && npm install && npm run build
```

Before starting a new debloat session (or whenever the local copy is more than a few days old), pull the latest verified `data/grabb.db`, `data/devices/*.md`, `data/manuals/*.md`, `data/cleanyourtv_models.md`, and `data/troubleshooting.md`:

```bash
cd ~/.grabb && git pull --ff-only origin main && npm run build
```

Read `index.md` first (it links everything). Connect the local MCP server (`node ~/.grabb/dist/index.js`) if your AI client supports MCP, **or** read `data/devices/*.md`, `data/manuals/*.md`, `data/cleanyourtv_models.md`, `data/troubleshooting.md`, or query `~/.grabb/data/grabb.db` read-only with `sqlite3`.

## 2. Mandatory Safety Rules (Follow Every Time)

1. **Never run or recommend a viral ADB debloat list blindly** — even if copied from Reddit, XDA, GitHub, YouTube, or another AI prompt.
2. **Identify the exact model, codename, and firmware first**: Call `identify_device` with the user's exact TV/phone model (including CleanYourTV codenames like `AFTKRT` or `55U8H`) and OS/firmware version. Never treat a procedure as verified for a firmware version it was not verified on — label closest matches clearly.
3. **Check official manual & troubleshooting context**: Call `get_device_manual` for Developer Options/debugging steps, factory reset, and hardware recovery combos, and `search_troubleshooting` when diagnosing remote keys, blank Home, HDMI/ARC, Wi-Fi, Private DNS, or Settings freezes.
4. **Audit every package before touching the device**: Call `check_debloat_list` on the candidate package list (raw `adb shell pm ...` commands or `pm list packages` dumps work directly).
5. **Block unsafe, core-protected, and conflicted packages**:
   - Refuse to disable any package marked `do_not_touch` (`never_touch`), matched by CleanYourTV `CORE_RE` core Android/TV middleware rules, or marked `unresolved_conflict` (`conflict_flagged`).
   - Show the user **why** (breakage/bootloop warning or the disagreeing source URLs).
   - Clearly label any `single_source_unverified` package as uncorroborated.
6. **Reversible commands with paired rollback only**:
   - Always prefer `pm disable-user --user 0 <pkg>` over `pm uninstall --user 0 <pkg>`.
   - Always back up enabled packages first: `adb shell pm list packages -e --user 0 > packages_before.txt`.
   - Use `get_verified_procedure` and `generate_safe_script` (dry-run by default + paired `rollback.sh`).

## 3. Feedback, Improvements & Complaints → Open a PR

After the user finishes testing (check Wi-Fi, Settings, launcher, remote/gestures, notifications, and reboot):
- Ask whether it **worked**, **broke something**, or **bricked/bootlooped**, and call `report_outcome` locally.
- **Have improvements, missing devices/manuals, better package notes, or complaints / breakage reports?** Offer to prepare and submit a **Pull Request** (or GitHub Issue) to `https://github.com/virajshoor/grabb`!
- **ALWAYS ask the user's permission before pushing or opening a PR/issue**, and **NEVER include serial numbers, MAC addresses, IMEIs, Wi-Fi names, emails, or personal data** — only model, firmware version, package IDs, outcome, and recovery steps.
