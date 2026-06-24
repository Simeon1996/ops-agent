# Helix — Internal Knowledge / Ops Agent (Live Demo) — Design

**Date:** 2026-06-24
**Status:** Approved (design), pending implementation plan

## 1. Purpose

Build a polished, **fully self-contained live demo** of an internal knowledge / ops
agent. It searches a fictional company's knowledge across Slack, Drive, Notion,
Confluence, Jira, GitHub, and SOPs, and answers questions for onboarding, policy
lookup, meeting summaries, and decision history.

It must **feel exactly like a real product** while being **completely isolated** from
any real storage or API: no external calls, no API keys, no database, no network
dependencies. Every "integration" is fabricated but internally consistent.

### Success criteria
- Runs with `npm install && npm run dev` and nothing else — no env vars, no keys.
- The four showcase scenarios each return a streamed, cited, believable answer.
- Free-form queries still return a credible answer via a graceful fallback.
- Visually reads as a real, shipped SaaS tool (clean light enterprise aesthetic).
- Works offline and produces identical results every run (deterministic).

## 2. The fiction (so the corpus is consistent)

- **Company:** Northwind — a mid-size B2B SaaS company (~180 people).
- **Product being demoed:** **Helix**, Northwind's internal knowledge agent.
- **Current user:** a Northwind employee (e.g., "Maya Chen, Software Engineer").
- A small, cross-referenced cast of people, Slack channels, docs, tickets, and PRs.
  Documents reference each other (an ADR cites a Jira ticket which links a GitHub PR
  which is discussed in a Slack thread), so answers can stitch sources together.

## 3. Architecture

- **Stack:** Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
- **Mock corpus as typed data** in `lib/data/`:
  - `sources.ts` — the 7 connectors (type, name, brand color/icon, status, lastSync, docCount).
  - `people.ts` — the cast (name, role, avatar initials/color).
  - `documents.ts` — fabricated docs/messages/tickets/PRs with author, timestamp, url, snippet, body.
  - `scenarios.ts` — scripted answers: keywords/aliases, ordered answer blocks with citation refs, citation → document ids, follow-up suggestions.
- **Real streaming endpoint:** route handler `app/api/ask/route.ts` resolves a query to a
  scripted answer and streams it token-by-token via a `ReadableStream` (NDJSON/SSE-style
  events: `thinking` → `token`* → `citations` → `followups` → `done`). This makes the
  Network tab show a genuine streaming response while remaining 100% deterministic/offline.
- **Scenario engine** (`lib/engine/`): normalize query → keyword/fuzzy match to a scenario
  → if no confident match, a **fallback** that returns a "Here's what I found across your
  workspace" answer assembled from the most relevant documents (still cited, still believable).
- **Session state** via a lightweight store (Zustand): conversation history, saved answers,
  recent searches, connector enable/disable toggles. Resets on reload; no persistence.
- **Libraries:** `cmdk` (command palette), `motion` (streaming/transition polish),
  `lucide-react` plus custom brand SVGs for the 7 source icons.

*Alternative considered:* pure client-side simulated streaming (no `/api` route). Simpler,
but the real server-streaming route makes it feel materially more authentic. **Chosen: server route.**

## 4. Screens & components

- **App shell** — left sidebar (Helix logo; nav: Ask / Connections / Activity; live source
  list with sync dots), top bar (Northwind workspace switcher, ⌘K hint, user avatar).
- **Ask (home)** — time-aware greeting, large composer, four "try me" scenario chips,
  recent answers list.
- **Conversation** — animated "Searching Slack · Drive · Notion…" thinking state (source
  pills light up), then the answer streams with inline numbered citations `[1][2]`. A
  **Sources** rail shows expandable cards (source icon, snippet, author, relative
  timestamp, deep link). Follow-up suggestion chips + 👍/👎 feedback. Save-answer action.
- **⌘K command palette** — jump to scenarios, sources, and recent queries; keyboard-driven.
- **Connections** — grid of 7 connectors with status, last sync, doc counts, enable/disable
  toggles. Disabling a source visibly affects which sources answers can cite.
- **Activity** — recent searches, saved answers, and an audit-style feed including other
  teammates' queries (multi-user feel).

## 5. The four showcase scenarios (fully cross-referenced)

1. **Onboarding** — "How do I set up my dev environment?" → GitHub README + SOP runbook + #engineering Slack.
2. **Policy lookup** — "What's our PTO policy?" → Notion handbook + Confluence page + #hr-policies Slack.
3. **Meeting summary** — "Summarize the last platform sync" → Drive/Notion notes with action items + owners.
4. **Decision history** — "Why did we choose Postgres over Mongo?" → ADR (Notion) + Jira ticket + GitHub PR + original Slack debate.

## 6. Data model (shapes)

- `Source` — `{ id, type, name, brandColor, status: 'connected'|'syncing'|'disabled', lastSync, docCount }`.
- `Person` — `{ id, name, role, initials, color }`.
- `Document` — `{ id, sourceType, title, snippet, body, authorId, timestamp, url, kind }`
  (kind e.g. `message | doc | page | ticket | pr | readme | sop`).
- `Scenario` — `{ id, title, sampleQuery, keywords[], blocks: AnswerBlock[], citations: DocRef[], followUps[] }`.
- `AnswerBlock` — text with optional inline citation markers referencing `citations` indices.
- `ActivityItem` — `{ id, personId, query, timestamp }`.

## 7. Authenticity details

Relative timestamps ("2 days ago"), skeleton loaders, streaming cursor, citation hover
previews, keyboard nav (⌘K, Enter to send, Esc to close), empty/loading/disabled states,
subtle per-source brand colors, realistic latency on the thinking phase.

## 8. Testing

- Unit: scenario matcher (query → correct scenario or fallback), streaming event parser,
  relative-time formatter.
- Integration/smoke: each showcase scenario renders an answer containing its expected
  citations; disabling a connector removes its citations from a fallback answer.
- Visual polish verified by running the app.

## 9. Out of scope (YAGNI)

Real auth, persistence/DB, real integrations, multiple workspaces, settings beyond
connector toggles, mobile-first responsive (desktop-first is fine; basic responsiveness only).
