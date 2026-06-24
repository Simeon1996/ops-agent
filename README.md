# Helix — Internal Knowledge / Ops Agent (Live Demo)

Helix is a fictional company's internal knowledge agent. Ask a question and it
searches across **Slack, Google Drive, Notion, Confluence, Jira, GitHub, and an
SOP library**, then answers with streamed, fully-cited responses — the way a real
enterprise knowledge tool (Glean, Guru, Dashworks) does.

> **Everything here is fabricated.** There are no real integrations, no API keys,
> no database, and no network calls leave the app. The "company" (Northwind), its
> people, channels, docs, tickets, and PRs are all invented but internally
> consistent, so answers can stitch sources together believably. It runs fully
> offline and returns the same results every time.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. That's the only setup — no environment variables.

## What to try

The home screen has four "try me" showcases, each a real multi-source answer:

1. **Onboarding** — *"How do I set up my dev environment?"* → SOP runbook + GitHub
   README + the `#engineering` Slack thread.
2. **Policy lookup** — *"What's our PTO policy?"* → Notion handbook + Confluence HR
   page + `#hr-policies`.
3. **Meeting summary** — *"Summarize the last platform sync"* → Drive notes +
   roadmap, with decisions and owner-assigned action items.
4. **Decision history** — *"Why did we choose Postgres over Mongo?"* → the ADR
   (Notion) + Jira ticket + GitHub PR + the original Slack debate.

Also worth a look:

- **Ask anything free-form.** Off-script questions fall back to a corpus search
  that still returns cited, believable results.
- **⌘K / Ctrl-K** opens the command palette to jump to questions, sources, and
  recent answers.
- **Connections** — toggle a source off and re-ask. Disconnected sources drop out
  of search and citations, and the answer renumbers its references.
- **Citations** — hover a numbered marker for a source preview; expand any card in
  the Sources rail for the full excerpt, author, and timestamp.

> Session state (history, saved answers, connector toggles) lives in memory, so a
> hard browser refresh resets the demo.

## How it works

- **Mock corpus** — typed data in `lib/data/` (sources, people, ~30 cross-linked
  documents, four scripted scenarios).
- **Engine** — `lib/engine/` matches a query to a scenario or builds a fallback
  search, filters citations to enabled sources, and renumbers markers.
- **Real streaming** — `app/api/ask` streams the answer token-by-token over a
  `ReadableStream` (NDJSON), so the network behaves like a live model while staying
  deterministic.
- **UI** — Next.js App Router + React + Tailwind, with a Zustand session store and
  the `cmdk` command palette.

## Tech

Next.js · React · TypeScript · Tailwind CSS · Zustand · cmdk · motion · Geist Mono.

```bash
npm test         # unit tests for the engine, store, and renderer
npm run build    # production build (includes type-check)
```
