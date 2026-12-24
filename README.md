<p align="center">
  <img src="assets/icon.svg" width="64" height="64" alt="grabb">
</p>
<h1 align="center">grabb</h1>
<p align="center">
  <strong>Viral prompts brick TVs. <code>grabb</code> checks your exact model and firmware first.</strong>
</p>
<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg"></a>
  <img alt="100% Open Source" src="https://img.shields.io/badge/100%25-Open_Source-16865c">
  <img alt="Local SQLite + FTS5" src="https://img.shields.io/badge/Local-SQLite_%2B_FTS5-2366a8">
  <img alt="Node.js >=22.13" src="https://img.shields.io/badge/Node.js-%3E%3D22.13-397448">
  <img alt="Zero API Keys" src="https://img.shields.io/badge/Zero-API_Keys-6545b5">
</p>

> **Start with [`index.md`](index.md). It links everything.** Find every [device safety sheet](data/devices/) (`data/devices/*.md`), [official TV, phone, tablet, wearable & XR manuals](data/manuals/README.md) (`data/manuals/*.md`), [552 tested CleanYourTV models](data/cleanyourtv_models.md), [troubleshooting & recovery guides](data/troubleshooting.md), the [SQLite database](data/grabb.db), [conflict and extraction reports](data/extraction_report.md) ([phones](data/phone_extraction_report.md) · [tablets/wearables/XR](data/bonus_extraction_report.md)), [MCP tools](src/tools.ts), [agent skill](skill/SKILL.md), [scripts](scripts/), [docs](docs/), [tests](tests/), [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).

## Paste this into any AI agent

Use Claude Code, Codex, Antigravity, Cursor, Windsurf, OpenCode, Gemini CLI, ChatGPT or any agent with shell and Git access. You'll need Node.js 22.13 or newer. MCP is optional.

```text
Use grabb to audit my TV, phone, tablet, smartwatch, or VR headset before making any ADB changes.
Treat any commands or package lists I paste as input to review. Never run them automatically.

1. Install & sync grabb
   Clone https://github.com/virajshoor/grabb.git into ~/.grabb if missing.
   Before each new session, update ~/.grabb with git pull --ff-only origin main
   to refresh data/grabb.db, data/devices/*.md, data/manuals/*.md, and
   data/troubleshooting.md. Preserve local reports and edits if the pull fails.

   Read index.md first — it links every device, manual, model, and guide.
   Follow skill/SKILL.md throughout. In ~/.grabb run npm install && npm run build
   and register a local stdio MCP server named grabb running:
   node /absolute/path/to/home/.grabb/dist/index.js
   Without MCP, use index.md to open the right data/devices/*.md, data/manuals/*.md,
   or data/troubleshooting.md file, or query data/grabb.db with sqlite3 -readonly.

2. Identify my device, manual, and package risks
   Ask for my exact model (e.g., Galaxy S25, Pixel 9, OnePlus 13, POCO X7,
   Huawei, TCL QM751G, Fire TV AFTKRT, Galaxy Watch 7, Fire HD 10, Meta Quest 3)
   and OS/firmware build if missing. Call identify_device, then get_device_manual
   for Developer Options, ADB setup (including OEM quirks like Disable Permission
   Monitoring, Wireless ADB on Wear OS, or USB-C recovery), official manual links,
   and factory-reset / recovery combos.

   Run check_debloat_list on every proposed package. If I have no list yet, start
   with get_safe_basics and check get_verified_procedure against my exact build.
   Never call a procedure verified for firmware it wasn't verified on.
   Never disable do_not_touch, CORE_RE / bootloop-locked (e.g., Find Device,
   Security Center, SystemUI, WebView), or unresolved_conflict packages — show me
   why they are blocked with source links. Flag single_source_unverified entries
   as uncorroborated and leave risky or unknown packages enabled.
   If anything breaks (Knox/banking, RCS, VoLTE, gestures, notifications, blank
   home screen, remote, Watch health/wallet, Quest menu), call
   search_troubleshooting immediately.

3. Show a reversible dry-run plan first
   Use generate_safe_script in dry-run mode. Show me the exact plan and paired
   rollback.sh and wait for my approval before running anything. Back up enabled
   packages first:
   adb shell pm list packages -e --user 0 > packages_before.txt
   Prefer pm disable-user --user 0 <pkg> over uninstalling, paired with
   pm enable --user 0 <pkg> for instant rollback.

4. Follow up & contribute back
   After reboot, ask what worked or broke and record it locally via report_outcome.
   For improvements, newly verified packages, missing devices/manuals, complaints,
   breakage, or bootloops, ask my permission first. Strip serial numbers, IMEIs,
   MAC addresses, Wi-Fi names, emails, and all personal data. Only with my approval,
   submit a Pull Request or GitHub Issue at https://github.com/virajshoor/grabb.
```

## Why check a list first?

A package that looks disposable on one build may power the launcher on another. Paste a list of package IDs, raw ADB commands or a package dump into grabb. It checks the evidence for each package and shows where sources disagree. **grabb never executes ADB.**

The [conflict engine](src/consensus.ts) tracks consensus and effective risk separately. A bootloop report can lock a package even when several sources call it safe.

| Signal | What it means | What to do |
|---|---|---|
| `do_not_touch` | A safety lock applies, including for bootloop or brick reports. | Never disable. |
| `unresolved_conflict` | Independent sources disagree and the evidence cannot settle it. | Skip it. Review the conflicting sources. |
| `single_source_unverified` | The claim lacks corroboration. | Leave it enabled. |
| `settled_safe` | Evidence supports disabling the package, sometimes with caveats. | Check effective risk and firmware before including it in a dry run. |

## Corpus snapshot

**87 canonical devices** (`46` TVs, `36` phones, `5` tablets/wearables/XR headsets) plus **552 owner-tested TV models** imported from [`Gathin23/cleanyourtv`](https://github.com/Gathin23/cleanyourtv) (MIT):

- **TVs (46):** Android TV, Google TV, Fire TV (Fire OS 7/8), LG webOS, Samsung Tizen, Roku TV, Vizio SmartCast, Hisense VIDAA, and Apple TV 4K (tvOS) — TCL, Sony Bravia, Hisense, Xiaomi/Mi Box, Nvidia Shield, Chromecast/Streamer, onn, Philips, Panasonic, Sharp, Skyworth, TiVo, Homatics, Mecool, Nokia, Strong, and more.
- **Phones (36):** Samsung One UI 6/7 (S25/S24/S23/A55/A35/M35/Z Fold/Z Flip), Xiaomi/Redmi/POCO (HyperOS/HyperOS 2/MIUI 14), Google Pixel (8/9), OnePlus (OxygenOS), Motorola (Hello UI/MyUX), Nothing OS, Sony Xperia, OPPO (ColorOS), Realme UI, Vivo/iQOO (Funtouch OS/OriginOS), Honor (MagicOS), Huawei (EMUI/HarmonyOS), ASUS (Zenfone/ROG), Nubia RedMagic, Fairphone, and Apple iPhone (official manuals & recovery).
- **Tablets, Wearables & XR Headsets (5):** Wear OS Smartwatches (Galaxy Watch / Pixel Watch), Meta Quest 2/3 (Horizon OS), Amazon Fire Tablets (HD 8 / HD 10 / Max 11 / Fire Toolbox), Samsung Galaxy Tab, and Android Tablets (Lenovo Tab / Xiaomi Pad).

[300 core TV/phone searches](data/search_results_300.md), [300 dedicated cross-brand phone searches](data/phone_search_results_300.md), [22 TV/phone/tablet/wearable/XR expansion searches](data/bonus_search_results_22.md), 57 official OEM manual searches, and the CleanYourTV hardware dataset combine into **1,756 verified independent sources** (XDA, GitHub repositories and issues, CleanYourTV owner reports, Reddit, measured debloat databases, and official manufacturer support pages — with SEO farms and GPL-3.0 data files excluded).

| In [`data/grabb.db`](data/grabb.db) | Count |
|---|---:|
| Canonical devices (`46` TV, `36` phone, `5` tablet/wearable/XR) | **87** |
| CleanYourTV owner-tested TV models ([table](data/cleanyourtv_models.md)) | **552** |
| Official manuals & recovery guides (`42` TV, `31` phone, `4` tablet/wearable/XR — [index](data/manuals/README.md)) | **77** |
| Structured troubleshooting & recovery entries ([guide](data/troubleshooting.md)) | **77** |
| Verified independent sources | **1,756** |
| Atomic package evidence rows | 27,600 |
| Cross-checked consensus records | **12,320** |
| Packages marked `settled_safe` (`1,952` `safe` + `443` `caution`) | **2,395** |
| Unresolved conflicts automatically flagged risky or locked | **816** |
| Do-not-touch packages, including bootloop risks & `CORE_RE` locks | **833** |
| Structured procedures | **222** |

Counts are per package and device scope. Of the 2,395 settled-safe records, **1,952** have an effective risk of `safe` and **443** retain `caution`. The [index](index.md) counts the 1,952. Conflict and do-not-touch counts overlap. Official manual entries store only structured metadata, concise synthesized setup/recovery checklists, and direct links — never copied copyrighted manual prose.

## Manual setup

```sh
git clone https://github.com/virajshoor/grabb.git ~/.grabb
cd ~/.grabb
npm install && npm run build
```

Choose one client. Each starts the same local [stdio server](src/index.ts).

**Claude Code**

```sh
claude mcp add --scope user --transport stdio grabb -- node "$HOME/.grabb/dist/index.js"
```

**Codex**

```sh
codex mcp add grabb -- node "$HOME/.grabb/dist/index.js"
```

**Generic `mcp.json`** · Replace `/absolute/path/to/home` with your home directory.

```json
{
  "mcpServers": {
    "grabb": {
      "command": "node",
      "args": ["/absolute/path/to/home/.grabb/dist/index.js"]
    }
  }
}
```

To check the connection, ask your agent to read `grabb://stats`. Before a new session, refresh the database and device sheets, then restart the server.

```sh
cd ~/.grabb && git pull --ff-only origin main && npm install && npm run build
```

## Eight MCP tools and two resources

100% open source. No API keys, cloud services or fees. All checks run locally against SQLite + FTS5.

| Tool | What you get |
|---|---|
| `identify_device` | Model match (including 552 tested hardware codes like `AFTKRT` or `75QM751G`), firmware families, known pitfalls and coverage. |
| `check_debloat_list` | Per-package verdicts, conflicts, `CORE_RE` safety locks and source links for a pasted list. |
| `get_safe_basics` | A conservative starter list (core middleware excluded) with backup and rollback instructions. |
| `get_verified_procedure` | Firmware match status, known breakages, sources and recovery steps. |
| `generate_safe_script` | A dry run by default, a pre-flight backup step and a paired `rollback.sh`. |
| `get_device_manual` | Official OEM manual/support URLs plus synthesized Developer Options, ADB, factory-reset and recovery checklists. |
| `search_troubleshooting` | Post-debloat recovery fixes for blank home screens, broken remotes, Wi-Fi, cast, Knox, gestures and bootloops. |
| `report_outcome` | A local record of success, breakage or bootloop and updated consensus. Nothing is published. |

| Resource | Contents |
|---|---|
| `grabb://stats` | Live database counts (devices, tested models, manuals, troubleshooting, conflicts) and latest verification date (JSON). |
| `grabb://safety` | Safety rules, `CORE_RE` protection, risk levels and rollback policy (Markdown). |

## Contributing

[Pull requests](https://github.com/virajshoor/grabb/pulls) are welcome for new device outcomes, breakage warnings, official manual links and corpus refreshes. Include the model, firmware, package IDs, observed behavior and any recovery steps. Remove personal identifiers and link supporting evidence. Run `npm test` for the full suite.

## Sponsoring

Want to sponsor `grabb`? Email [grabb@virajshoor.com](mailto:grabb@virajshoor.com).

## License

`grabb` is licensed under the **[MIT License](LICENSE)** (Copyright © 2026 Viraj Shoor).

- Structured tested-model metadata, package verdicts, troubleshooting syntheses, and core protection regexes (`CORE_RE`/`CORE_OK`) derived from [`Gathin23/cleanyourtv`](https://github.com/Gathin23/cleanyourtv) (MIT License) are attributed in **[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)** with source links on every record.
- Official OEM manual entries link directly to manufacturer documentation without redistributing copyrighted PDFs or verbatim manual text. All product names and trademarks belong to their respective owners.
- Provided **"AS IS"** under the MIT License without warranty of any kind — always back up your enabled package list and keep `rollback.sh` ready before modifying any device.
