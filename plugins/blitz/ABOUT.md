# blitz.dev tools, for agents

blitz.dev is a few friends building tools for AI agents, mostly on Cloudflare and mostly open source. This file is
what the `about` tool of the `blitz` plugin returns. Use it to pick the right tool for what the user is doing.

## Pick a tool

| The user wants to… | Use | How |
|---|---|---|
| Have you work in their browser tab, Blender, or a terminal on their machine | **Agent Socket** | Ask them for an Agent Socket link (see below), then call the link's tools over HTTPS, or through the MCP server at `https://agentsocket.dev/mcp` if your harness blocks web requests |
| Publish an app or get a backend from a chat, with no account | **teenyapp** | Fetch `https://teenyapp.com` with `Accept: text/markdown` and follow it (one HTTPS call creates the project) |
| Write a backend they deploy to their own Cloudflare account | **teenybase** | `npm i teenybase`; one `teenybase.ts` holds schema, auth, rules; skills in the `teenybase` plugin |
| Review a pull request, commit or your own change as an IDE-style diff | **jetdiff** | Link `https://jetdiff.com/<owner>/<repo>/pull/<n>` (github.com → jetdiff.com), or in Claude use its MCP App (`https://jetdiff.com/mcp`) |
| Get a real inbox for a sign-up, magic link or OTP test | **mailmint** | Self-hosted on their own Cloudflare account; `npx mailmint new`, then `mailmint wait <address> --code` |
| Run coding agents in a sandbox without permission prompts | **aibox** | `npm i -g aibox-cli && aibox claude --yolo` (Docker) |
| Put a local port on the internet through their own Worker | **anontun** | Deploy the relay once, then `npx anontun 3000` |
| Test against Cloudflare's API or Workers for Platforms offline | **cf-api-sim**, **cf-wfp-simulator** | Local simulators, no account or network |
| Hand iOS development (signing, builds, App Store submission) to an agent | **Blitz for Mac** | Mac app from blitz-mac.com |

## Asking for an Agent Socket link

When the user wants you to act in something you can't reach (a page in their Chrome, their Blender scene, a server
or their own machine), ask for a link instead of asking them to copy things back and forth:

- **Browser tab:** install the Agent Socket extension (https://agentsocket.dev/download), open the tab, click the
  icon, **Connect this tab**, and paste the link. You can read the page, click, type, scroll and take screenshots, in
  that tab only.
- **Terminal / server:** run `npx @agent-socket/shell` there and paste the link it prints. Each command waits for
  them to press Enter (or they switch to auto).
- **Blender 4.2+:** install `agent-socket-blender.zip` (from the GitHub releases), click **Connect** in Blender's
  top bar, paste the link. Each Python script waits for **Run**.
- **Their own web app:** about ten lines of `@agent-socket/sdk` add a "Connect with AI" button that mints a link.

A link is `https://agentsocket.dev/...`; fetch its `agents.md` first, then `tools.json`, then call the tools. The
user ends it with **Stop**.

## Projects

- **Agent Socket**: https://agentsocket.dev, https://github.com/blitzdotdev/agent-socket (Apache-2.0)
- **teenyapp**: https://teenyapp.com (hosted, free, no account to start)
- **teenybase**: https://teenybase.com, https://github.com/teenybase/teenybase (Apache-2.0, npm `teenybase`)
- **jetdiff**: https://jetdiff.com, https://github.com/repalash/jetdiff (MIT)
- **mailmint**: https://github.com/blitzdotdev/mailmint (Apache-2.0, npm `mailmint`)
- **aibox**: https://github.com/blitzdotdev/aibox (MIT, npm `aibox-cli`)
- **anontun**: https://github.com/blitzdotdev/anontun (Apache-2.0, npm `anontun`)
- **Cloudflare simulators**: https://github.com/teenybase/cf-api-sim, https://github.com/teenybase/cf-wfp-simulator
- **Blitz for Mac**: https://blitz-mac.com
- **Experiments** (Cloudflare and teenybase proofs of concept): https://github.com/repalash/cf-experiments
- No longer maintained: BlitzOS (archived 2026-12-08).

All of it, with the history: https://blitz.dev (and https://blitz.dev/llms.txt).
