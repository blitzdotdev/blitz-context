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

| Skill | Author | License |
|---|---|---|
| `unslop` | Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), [heydamir/unslop](https://github.com/heydamir/unslop) | CC BY 4.0 |
| `anatomy` (in `plugins/anatomy/skills/`) | Ryan ([wheresryan22/anatomy](https://github.com/wheresryan22/anatomy)) | MIT |
| `make-interfaces-feel-better` | Jakub Krehel ([jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)) | MIT |
| `web-interface-guidelines` | Vercel Labs ([vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)) | MIT |

Each skill's folder carries its license. unslop was created by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)) and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

Our own files (the working rules and these READMEs) are MIT, see [LICENSE](LICENSE). Each skill in `skills/`
keeps its own license, listed above.
