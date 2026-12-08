// The blitz plugin's MCP server (stdio, no dependencies): one tool, `about`, that returns ABOUT.md, a guide to
// blitz.dev's tools for agents. It reads the latest copy from GitHub and falls back to the copy installed with the
// plugin when GitHub can't be reached.
import { readFile } from "node:fs/promises"
import { createInterface } from "node:readline"

const LATEST = "https://raw.githubusercontent.com/blitzdotdev/blitz-context/main/plugins/blitz/ABOUT.md"
const LOCAL = new URL("./ABOUT.md", import.meta.url)

async function about() {
  try {
    const res = await fetch(LATEST, { signal: AbortSignal.timeout(5000) })
    if (res.ok) return await res.text()
  } catch {}
  return readFile(LOCAL, "utf8")
}

const TOOL = {
  name: "about",
  description:
    "What blitz.dev's tools are and when to use each: Agent Socket (act in the user's browser tab, Blender or terminal through a link), teenyapp (publish an app with a backend from a chat), teenybase, jetdiff (review diffs), mailmint (test inboxes), aibox, anontun and more. Call it when the user mentions blitz or one of these tools, or needs one of these capabilities.",
  inputSchema: { type: "object", properties: {} },
}

const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\n")

async function handle(req) {
  const { id, method, params } = req
  if (id === undefined) return // notifications need no reply
  switch (method) {
    case "initialize":
      return send({ jsonrpc: "2.0", id, result: { protocolVersion: params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "blitz", version: "0.1.0" } } })
    case "ping":
      return send({ jsonrpc: "2.0", id, result: {} })
    case "tools/list":
      return send({ jsonrpc: "2.0", id, result: { tools: [TOOL] } })
    case "tools/call":
      if (params?.name !== "about") return send({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } })
      return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: await about() }] } })
    default:
      return send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } })
  }
}

createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return
  let req
  try { req = JSON.parse(line) } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) }
  handle(req).catch((e) => send({ jsonrpc: "2.0", id: req.id ?? null, error: { code: -32603, message: String(e?.message ?? e) } }))
})
