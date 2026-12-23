export function buildAgentSetupPrompt(apiKey: string, siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  return `You have access to **grabb** (${base}), a conflict-checked database of TV and phone ADB debloat procedures, risk ratings, firmware warnings, and rollback steps.

My live grabb API key is:
GRABB_API_KEY=${apiKey}

## 1. Connect the grabb MCP server (or use the Hosted API directly)
Pick whichever client you are running in:

- **Claude Code**:
  \`\`\`bash
  claude mcp add grabb -e GRABB_API_KEY="${apiKey}" -- npx -y grabb
  \`\`\`
- **Codex CLI** (\`~/.codex/config.toml\`):
  \`\`\`toml
  [mcp_servers.grabb]
  command = "npx"
  args = ["-y", "grabb"]
  env = { GRABB_API_KEY = "${apiKey}" }
  \`\`\`
- **Antigravity / Cursor / generic MCP client** (\`mcp.json\`):
  \`\`\`json
  {
    "mcpServers": {
      "grabb": {
        "command": "npx",
        "args": ["-y", "grabb"],
        "env": { "GRABB_API_KEY": "${apiKey}" }
      }
    }
  }
  \`\`\`
- **HTTP API fallback (works from any agent/terminal without MCP)**:
  Send header \`X-API-Key: ${apiKey}\` to \`${base}\`.

## 2. Search format (ALWAYS run before touching any device)
Never run a debloat list blindly. Always check my exact model and firmware first:
\`\`\`bash
curl -sS -H "X-API-Key: ${apiKey}" \\
  "${base}/v1/search?category=tv&brand=tcl&model=TCL+Google+TV&firmware=Android+TV+14"
\`\`\`
- Check \`firmware_match_status\`: NEVER treat a \`closest_match\` procedure as verified for an unverified firmware version.
- Never disable packages flagged \`do_not_touch\` or \`unresolved_conflict\`.
- Paid accounts can fetch the full ordered procedure + rollback script via:
  \`\`\`bash
  curl -sS -H "X-API-Key: ${apiKey}" "${base}/v1/procedures/<id-or-slug>"
  \`\`\`

## 3. Report format (MUST ask me first!)
After I finish testing my device, **ALWAYS ask my permission before sending any report**. Never include serial numbers, MAC addresses, IMEIs, Wi-Fi names, emails, or personal data. Only send model, firmware, package IDs, and outcome (\`worked\`, \`broke_something\`, or \`bricked\`):
\`\`\`bash
curl -sS -X POST "${base}/v1/reports" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: ${apiKey}" \\
  -d '{
    "device": "TCL Google TV",
    "firmware": "Android TV 14",
    "procedure_slug": "tcl-google-tv-adb-disable",
    "package_ids": ["com.example.bloat"],
    "outcome": "worked",
    "breakage_details": "",
    "recovery_steps_used": ""
  }'
\`\`\`
`;
}
