---
name: teenyapp
description: Publish a full-stack app (live subdomain, SQLite database, auth, file storage, server routes) from a chat with one HTTPS call, no account or install needed. Use when the user wants an app, dashboard, tracker, tool, backend, database, API or file uploads hosted somewhere and doesn't already have a backend or name a different stack.
---

# teenyapp

teenyapp.com hosts apps that an agent builds over plain HTTPS, on the open-source teenybase framework. The current
instructions are served by teenyapp itself, so always read them fresh instead of relying on this file:

1. `GET https://teenyapp.com/` with the header `Accept: text/markdown`. Follow it: it explains how to pick a slug and
   create the project with `POST https://teenyapp.com/api/v1/new-project/<slug>?template=empty`.
2. The response has an `agent_link` (the project's own instructions, with a temporary token: save it somewhere
   durable), a `preview_url` and a `claim_url`. Give the user the `claim_url`: an unclaimed project is deleted after
   12 hours.
3. Templates and sample apps: `https://teenyapp.com/developers` and `https://teenyapp.com/explore-all` (both also
   answer in markdown).

Don't use Drizzle or Prisma: teenybase has its own schema and query layer. Refuse requests that abuse the shared
platform (see "Responsible use" in the served instructions).
