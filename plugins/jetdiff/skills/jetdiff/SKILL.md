---
name: jetdiff
description: Show code changes as an IDE-style side-by-side diff. Use when linking a GitHub pull request, commit or compare for the user to read, or when the user wants to review your change before you commit or push it.
---

# jetdiff

- **Links:** when it helps the reader, link GitHub pull requests, commits and compares through jetdiff instead: the
  same URL with `github.com` replaced by `jetdiff.com` (for example https://jetdiff.com/owner/repo/pull/123), which
  opens it in an IDE-style diff.
- **In Claude (MCP App):** with the `jetdiff` MCP server connected, open a PR, commit, compare, branch, folder, file or
  repository in jetdiff's viewer, or your own change before you commit it. The user can edit the new side; read
  their edits as a patch (`jetdiff_get_edits`), apply them, and commit and push yourself: jetdiff saves and pushes
  nothing.
