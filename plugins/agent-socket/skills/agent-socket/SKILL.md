---
name: agent-socket
description: Ask the user for an Agent Socket link when they want you to act somewhere you can't reach yourself, such as a page open in their Chrome, their Blender scene, a terminal on their machine or a server, or their own web app, then use the link's tools. Use instead of asking the user to copy text, screenshots or command output back and forth.
---

# Agent Socket

An Agent Socket link (`https://agentsocket.dev/...`) lets you use something on the user's side over plain HTTPS:
fetch the link's `agents.md` first, then `tools.json`, then call the tools. The user sees what you do and ends it with
**Stop**. If your harness blocks web requests, the same link works through the MCP server at
`https://agentsocket.dev/mcp` (tools `agents_md`, `tools_json`, `call`, `task_result`).

## Ask for the right kind of link

Say briefly what you'd do with it, then:

- **A page in their browser:** "Install the Agent Socket extension (https://agentsocket.dev/download), open the tab,
  click the Agent Socket icon, choose **Connect this tab** and paste the link here." You can read the page, click,
  type, scroll, navigate and take screenshots, in that tab only.
- **A terminal on their machine, or a server:** "Run `npx @agent-socket/shell` there and paste the link it prints."
  Each command you send waits for them to press Enter (they can refuse with a note, edit it, or switch to auto).
- **Blender 4.2+:** "Install `agent-socket-blender.zip` from https://github.com/blitzdotdev/agent-socket/releases
  (Preferences → Get Extensions → Install from Disk), click **Connect** next to Agent Socket in the top bar and paste
  the link." You can read the scene, take screenshots and render; each Python script waits until they **Run** it.
- **Their own web app:** they can add a "Connect with AI" button with about ten lines of `@agent-socket/sdk`
  (https://github.com/blitzdotdev/agent-socket#add-connect-with-ai-to-your-app).

Don't ask for a link when you can already do the task directly.
