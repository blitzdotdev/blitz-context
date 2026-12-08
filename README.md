# blitz-context

The agent skills and working rules we use at Blitz, collected in one place. Point your agent at a skill folder,
or copy the rules into your own `CLAUDE.md` or `AGENTS.md`.

## Layout

```
skills/
  unslop/                       turn AI-looking UI into a designed interface
  anatomy/                      interactive isometric SVG figures that explain technical ideas
  make-interfaces-feel-better/  design-engineering details that make UI feel polished
  web-interface-guidelines/     review UI against the Vercel Web Interface Guidelines
  mailmint/                     disposable inboxes for sign-up, OTP and magic-link testing
rules/
  working-rules.md              how we ask agents to work: process, commits, production, data, environment
```

To install a skill for Claude Code, copy its folder to `~/.claude/skills/<name>/` (all projects) or
`.claude/skills/<name>/` (one project).

## Skills and their licenses

Most of these skills are other people's work, copied as published (the one change is noted in the table). Each folder carries its license; keep it, and
keep the credit, in any copy.

| Skill | Author and source | License | Copied from |
|---|---|---|---|
| `unslop` | Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), https://github.com/heydamir/unslop, https://heydamir.design/unslop | CC BY 4.0 | `skills/unslop` at commit `32d9bd5` (2026-10-29); upstream has moved on since |
| `anatomy` | Ryan (wheresryan22), https://github.com/wheresryan22/anatomy | MIT | the whole repo at commit `e6600ff` (2026-10-13), without its `.github` folder |
| `make-interfaces-feel-better` | Jakub Krehel, https://github.com/jakubkrehel/make-interfaces-feel-better | MIT | `skills/make-interfaces-feel-better` on `main` (2026-10-26) |
| `web-interface-guidelines` | Vercel Labs, https://github.com/vercel-labs/web-interface-guidelines | MIT | `command.md` on `main`, with skill frontmatter added and its `$ARGUMENTS` line reworded so it works as a skill |
| `mailmint` | Blitz, https://github.com/blitzdotdev/mailmint | Apache-2.0 | `skills/mailmint` in the mailmint repo |

The unslop credit, as its license asks: unslop was created by Damir Sokolovsky
([@heydamir](https://x.com/heydamir)) and is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). No changes were made to it here.

## Updating

Refresh a third-party skill from its upstream rather than editing it here, and update the commit in the table
above.

## License

Our own files (the working rules and these READMEs) are MIT, see [LICENSE](LICENSE). Each skill in `skills/`
keeps its own license, listed above.
