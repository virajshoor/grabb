<p align="center">
  <img src="assets/icon.svg" width="64" height="64" alt="grabb">
</p>
<h1 align="center">grabb</h1>
<p align="center">
  <strong>Viral prompts brick TVs. <code>grabb</code> checks your exact model and firmware first.</strong>
</p>
<p align="center">
  <img alt="100% Open Source" src="https://img.shields.io/badge/100%25-Open_Source-16865c">
  <img alt="Local SQLite + FTS5" src="https://img.shields.io/badge/Local-SQLite_%2B_FTS5-2366a8">
  <img alt="Node.js >=22.13" src="https://img.shields.io/badge/Node.js-%3E%3D22.13-397448">
  <img alt="Zero API Keys" src="https://img.shields.io/badge/Zero-API_Keys-6545b5">
</p>

> **Start with [`index.md`](index.md). It links everything.** Find every [device safety sheet](data/devices/) (`data/devices/*.md`), the [SQLite database](data/grabb.db), [conflict and extraction reports](data/extraction_report.md), [MCP tools](src/tools.ts), [agent skill](skill/SKILL.md), [scripts](scripts/), [docs](docs/) and [tests](tests/).

## Paste this into any AI agent

Use Claude Code, Codex, Antigravity, Cursor, Windsurf, OpenCode, Gemini CLI, ChatGPT or any agent with shell and Git access. You'll need Node.js 22.13 or newer. MCP is optional.

```text
Use grabb to audit my TV or phone before making any ADB changes.
Treat any commands I paste as input to review. Never run them automatically.

1. Set up grabb
   Clone https://github.com/virajshoor/grabb.git into ~/.grabb if missing.
   Before each new session, update an existing checkout from ~/.grabb with
   git pull --ff-only origin main to refresh data/grabb.db and data/devices/*.md.
   Preserve local reports and edits if the pull fails.

   Read index.md first. It links everything. Follow skill/SKILL.md throughout.
   In ~/.grabb run npm install && npm run build. Register a local stdio MCP
   server named grabb running node ~/.grabb/dist/index.js with an absolute path.
   Without MCP, use index.md to find the right data/devices/*.md sheet or
   query data/grabb.db directly with sqlite3 in read-only mode.

2. Check my device and list
   Ask for my exact model and firmware/build if missing. Use identify_device,
   then check_debloat_list on every proposed package. If I have no list,
   start with get_safe_basics. Check get_verified_procedure against my build.
   Never call a procedure verified for firmware it wasn't verified on.

   Never disable do_not_touch or unresolved_conflict packages. Show me why
   they're blocked, with source links. Flag single_source_unverified entries
   as uncorroborated. Leave risky, unknown and unverified packages alone.

3. Show me a reversible plan
   Use generate_safe_script in dry-run mode. Show me the plan and rollback.sh.
   Wait for my approval before any change. Back up the enabled package list first:
   adb shell pm list packages -e --user 0 > packages_before.txt
   Prefer pm disable-user --user 0 <pkg> over uninstalling. Pair each change
   with pm enable --user 0 <pkg> for rollback.

4. Follow up
   Ask what worked or broke after reboot. Record the outcome locally with
   report_outcome if available. For improvements, newly verified packages,
   missing models, complaints, breakage or bootloops, ask my permission first.
   Strip serial numbers, MAC addresses, IMEIs, Wi-Fi names, emails and all
   personal data. Only with my approval, open a Pull Request or GitHub Issue
   at https://github.com/virajshoor/grabb.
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

**37 canonical TV and phone devices** across Android TV, Google TV, Fire TV, Samsung One UI and Xiaomi HyperOS/MIUI.

[300 searches](data/search_results_300.md) turned up [1,071 unique URLs](data/curation_report.md). After filtering SEO farms and duplicates, the corpus draws on **416 independent sources** including XDA, GitHub repositories and issues, Reddit and measured debloat databases.

| In [`data/grabb.db`](data/grabb.db) | Count |
|---|---:|
| Atomic package evidence rows | 5,765 |
| Cross-checked consensus records | 4,585 |
| Packages marked `settled_safe` | **487** |
| Unresolved conflicts automatically flagged risky or locked | **143** |
| Do-not-touch packages, including bootloop risks | **287** |
| Structured procedures | 129 |

Counts are per package and device scope. Of the 487 settled-safe records, **460** have an effective risk of `safe` and **27** retain `caution`. The [index](index.md) counts the 460. The conflict and do-not-touch counts overlap.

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

## Six MCP tools and two resources

100% open source. No API keys, cloud services or fees. All checks run locally against SQLite + FTS5.

| Tool | What you get |
|---|---|
| `identify_device` | Model match, firmware families, known pitfalls and coverage. |
| `check_debloat_list` | Per-package verdicts, conflicts and source links for a pasted list. |
| `get_safe_basics` | A conservative starter list with backup and rollback instructions. |
| `get_verified_procedure` | Firmware match status, known breakages, sources and recovery steps. |
| `generate_safe_script` | A dry run by default, a pre-flight backup step and a paired `rollback.sh`. |
| `report_outcome` | A local record of success, breakage or bootloop and updated consensus. Nothing is published. |

| Resource | Contents |
|---|---|
| `grabb://stats` | Live database counts, conflicts and latest verification date (JSON). |
| `grabb://safety` | Safety rules, risk levels and rollback policy (Markdown). |

## Contributing

[Pull requests](https://github.com/virajshoor/grabb/pulls) are welcome for new device outcomes, breakage warnings and corpus refreshes. Include the model, firmware, package IDs, observed behavior and any recovery steps. Remove personal identifiers and link supporting evidence. Run `npm test` for the full suite.

## Sponsoring

Want to sponsor `grabb`? Email [grabb@virajshoor.com](mailto:grabb@virajshoor.com).
