# Working rules

The conventions we give coding agents (Claude Code and others) on our projects, taken from our private instruction
files with project names, paths, hosts and credentials removed. Drop the parts you want into your own `CLAUDE.md`
or `AGENTS.md`.

## How to work

- Research before implementing. Brainstorm before coding.
- No assumptions: verify claims, don't guess.
- Ask for approval before structural or architectural changes to core code.
- Update docs and skills when features change.
- Track issues in the repo's issues folder whenever you find them.
- Work in git worktrees and clean them up when done, unless asked to work in the local checkout.
- Check which repo you are working in. A workspace can hold several independent repos side by side (not
  submodules), and a change may belong to a different one than the folder suggests.
- Use only Opus subagents. Use them only for long tasks that need fresh context or thinking; do most things
  yourself. Verify subagent work.
- Whenever something isn't accessible or available, build your own simulator or emulator for it, covering all
  the edge cases. Ask first.
- Put self-use reference scripts in `./scripts`. Improve or replace them whenever needed, use your judgement,
  and add notes for yourself.
- When executing long tasks or flows, share progress updates in the team's progress channel.
- For long-running flows, use `/loop 10m` to check on them (Claude Code). Don't worry about context.
- After every context compaction, before acting, rebuild the real conversation from the session transcript and
  read it, so you ground in what was actually said and decided, not just the lossy summary. Don't trust the
  summary over the transcript.

## What not to commit

- **Never commit placeholder strings or values intended to be "filled in later".** This has happened before (for
  example `build: 'anon-v1'`, `id: '00000000…'`) and the placeholder rots into the standard. Either wire it to
  the real source (env var, build-time constant, runtime lookup) or remove the field entirely. The same applies
  to TODOs in committed code that imply unfinished work: open an issue or move it to a plan file. A placeholder
  commit silently rots; a missing field forces a real decision.
- Secrets and tokens live in a gitignored secrets file, loaded into the environment when needed. Never commit
  them.

## Production

- **Always take a fresh backup of production data before any remote deploy**, and before any remote command
  that can destroy data. Encrypt backups before storing them off-site, and never upload one unencrypted. Keep the
  keys a restore needs (for example the encryption keys for stored secrets) in the backup, or the restore is
  useless.

## Data

- Don't publish anything to hosted pages (artifact sites, hosted docs, design canvases or anything similar)
  unless the user asks for it in that conversation. By default, deliverables go into the project folder as
  files, or to a local dev server.
- Don't send project data to third-party services unless the user explicitly asks for that service by name.

## Environment

- In a sandbox container with passwordless sudo, install a missing tool directly instead of asking.
- When the agent runs in a container, `http://localhost:<port>` links don't work from the user's browser. Give
  links through whatever proxy or published port reaches the container, and make dev servers listen on
  `0.0.0.0`, not `127.0.0.1` (`wrangler dev --ip 0.0.0.0`, `vite --host`, or the tool's bind-address option).
- Native binaries (esbuild, workerd) are platform-specific. After switching between macOS and Linux, run
  `npm install` in the affected package to get the right binaries.
- Headless screenshots on Alpine: install the system Chromium (`apk add chromium`). Don't use Playwright's
  Chromium there: it is built for glibc and segfaults on musl.
- `NODE_OPTIONS='--dns-result-order=ipv4first' npx wrangler dev` for networking issues.
- Ask for GPU access when a task is rendering-heavy, instead of waiting on software rendering.

## Cloudflare Workers

- Always use `wrangler.jsonc`, not `wrangler.toml`, in any new Worker. JSONC keeps comments (unlike plain JSON),
  is parseable by standard tooling (`jsonc-parser` in Node, `sed 's,//.*,,' | jq` in shell), and matches the
  rest of our config style. Convert existing `.toml` files when you touch them.
- Cloudflare's docs are available as Markdown for agents:
  https://developers.cloudflare.com/style-guide/ai-tooling/index.md

## Reviewing changes

- When it helps the reader, link GitHub pull requests, commits and compares through jetdiff instead: the same URL
  with `github.com` replaced by `jetdiff.com` (for example https://jetdiff.com/owner/repo/pull/123), which opens it
  in an IDE-style diff. ([jetdiff](https://github.com/repalash/jetdiff), MIT; in Claude it is also an MCP App that
  shows the agent's own change for review and editing before it pushes.)
