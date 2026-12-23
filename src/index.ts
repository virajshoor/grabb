#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ensureSchema, openGrabbDb, resolveDbPath } from "./db.js";
import { registerGrabbToolsAndResources } from "./tools.js";

async function main(): Promise<void> {
  const readOnly = process.env.GRABB_READ_ONLY === "1" || process.env.GRABB_READ_ONLY === "true";
  const dbPath = resolveDbPath();
  const db = openGrabbDb(dbPath, readOnly);
  if (!readOnly) {
    ensureSchema(db);
  }

  const server = new McpServer({
    name: "grabb",
    version: "0.1.0",
  });

  registerGrabbToolsAndResources(server, db);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`[grabb] MCP stdio server ready (db=${dbPath}, readOnly=${readOnly})`);
}

main().catch((err) => {
  console.error("[grabb] Fatal startup error:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});
