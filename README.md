# blitz-context

The Claude plugin marketplace for blitz.dev's tools, plus the skills and working rules we use, in one place.

## The marketplace

In Claude Code:

```
/plugin marketplace add blitzdotdev/blitz-context
/plugin install blitz@blitz
```

| Plugin | What it gives your agent | Source |
|---|---|---|
| `blitz` | One `about` tool: what each of our tools is and when to use it (returns [plugins/blitz/ABOUT.md](plugins/blitz/ABOUT.md), the latest from this repo) | `plugins/blitz` |
| `agent-socket` | A skill to ask for an Agent Socket link when the user wants work done in their browser tab, Blender, terminal or web app, and the `https://agentsocket.dev/mcp` server | `plugins/agent-socket` |
| `jetdiff` | jetdiff's MCP App (`https://jetdiff.com/mcp`) and a skill for linking PRs through jetdiff.com | `plugins/jetdiff` |
| `teenyapp` | A skill to publish a full-stack app from a chat through teenyapp.com | `plugins/teenyapp` |
| `teenybase` | The teenybase skills (config, auth, rules, migrations) | `plugin/` in [teenybase/teenybase](https://github.com/teenybase/teenybase) |
| `mailmint` | The mailmint skill (disposable inboxes on your own Cloudflare account) | `skills/` in [blitzdotdev/mailmint](https://github.com/blitzdotdev/mailmint) |
| `anatomy` | Interactive isometric SVG figures (third-party, MIT) | `plugins/anatomy` |

Updates follow commits to this repo: run `/plugin marketplace update blitz`, or turn on auto-update for it in `/plugin`.

Also ours, not a plugin: [aibox](https://github.com/blitzdotdev/aibox) (run coding agents in a Docker sandbox,
`npm i -g aibox-cli`). Everything we've built: https://blitz.dev.

## Layout

```
.claude-plugin/marketplace.json  the marketplace
plugins/
  blitz/                         the about tool (server.mjs, no dependencies) and ABOUT.md
  agent-socket/  jetdiff/  teenyapp/  anatomy/
skills/                          skills we use that aren't in the marketplace
  unslop/  make-interfaces-feel-better/  web-interface-guidelines/
rules/
  working-rules.md               how we ask agents to work: process, commits, production, data, environment
```

To use a skill from `skills/` without the marketplace, copy its folder to `~/.claude/skills/<name>/` (all
projects) or `.claude/skills/<name>/` (one project).

## Skills and their licenses

Most of these skills are other people's work, copied as published (the one change is noted in the table). Each folder carries its license; keep it, and
keep the credit, in any copy.

| Skill | Author and source | License | Copied from |
|---|---|---|---|
| `unslop` | Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), https://github.com/heydamir/unslop, https://heydamir.design/unslop | CC BY 4.0 | `skills/unslop` at commit `32d9bd5` (2026-10-29); upstream has moved on since |
| `anatomy` (in `plugins/anatomy/skills/`) | Ryan (wheresryan22), https://github.com/wheresryan22/anatomy | MIT | the whole repo at commit `e6600ff` (2026-10-13), without its `.github` folder |
| `make-interfaces-feel-better` | Jakub Krehel, https://github.com/jakubkrehel/make-interfaces-feel-better | MIT | `skills/make-interfaces-feel-better` on `main` (2026-10-26) |
| `web-interface-guidelines` | Vercel Labs, https://github.com/vercel-labs/web-interface-guidelines | MIT | `command.md` on `main`, with skill frontmatter added and its `$ARGUMENTS` line reworded so it works as a skill |

The unslop credit, as its license asks: unslop was created by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)) and is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). No changes were made to it here.

## Updating

Refresh a third-party skill from its upstream rather than editing it here, and update the commit in the table
above.

## License

Our own files (the working rules and these READMEs) are MIT, see [LICENSE](LICENSE). Each skill in `skills/`
keeps its own license, listed above.
