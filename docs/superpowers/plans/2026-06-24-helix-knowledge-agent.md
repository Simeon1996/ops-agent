# Helix Knowledge Agent Demo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. UI tasks additionally use the **frontend-design** skill for aesthetic execution.

**Goal:** A fully self-contained, deterministic Next.js demo of "Helix," an internal knowledge / ops agent that searches a fictional company's Slack/Drive/Notion/Confluence/Jira/GitHub/SOPs and answers onboarding, policy, meeting-summary, and decision-history questions — with real streaming, citations, and a polished light-enterprise UI.

**Architecture:** All data is typed TypeScript in `lib/data/`. A deterministic scenario engine matches a query to a scripted answer (or a graceful fallback). A `/api/ask` route streams the answer token-by-token over a `ReadableStream` (NDJSON events) so the network behaves like a real LLM product while staying offline. UI is React 19 + Tailwind v4; session state via Zustand; command palette via `cmdk`; motion via `motion`.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Zustand, cmdk, motion, lucide-react, Vitest + @testing-library/react.

## Global Constraints

- No external API calls, no API keys, no database, no env vars required to run.
- Must run with `npm install && npm run dev` only.
- Deterministic: identical output every run for the same query.
- Company = **Northwind**; product = **Helix**; current user = **Maya Chen, Software Engineer**.
- 7 sources exactly: `slack`, `drive`, `notion`, `confluence`, `jira`, `github`, `sop`.
- Aesthetic: clean light enterprise (airy whites, soft shadows, rounded cards). Desktop-first.
- TypeScript strict. Path alias `@/*` → project root.

---

### Task 0: Scaffold project, tooling, design tokens

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`
- Create: `app/layout.tsx`, `app/globals.css`, `app/page.tsx` (temporary placeholder)
- Create: `.gitignore` (already exists — verify)

**Interfaces:**
- Produces: working `npm run dev`, `npm run build`, `npm test`; Tailwind v4 configured; design tokens (CSS variables) for the light-enterprise palette; `@/*` alias.

- [ ] **Step 1:** Scaffold with `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --use-npm --eslint --turbopack --yes` (run in the existing empty dir; accept overwrite of nothing destructive). If interactive prompts block, create files manually per the steps below.
- [ ] **Step 2:** Add deps: `npm i zustand cmdk motion lucide-react clsx tailwind-merge` and dev deps: `npm i -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`.
- [ ] **Step 3:** Add `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: ['./vitest.setup.ts'], globals: true },
  resolve: { alias: { '@': resolve(__dirname, '.') } },
});
```
- [ ] **Step 4:** Add `vitest.setup.ts` with `import '@testing-library/jest-dom';`. Add `"test": "vitest run"` and `"test:watch": "vitest"` to `package.json` scripts.
- [ ] **Step 5:** Define design tokens in `app/globals.css` (CSS variables): background `#FAFAFA`, surface `#FFFFFF`, border `#ECECEF`, ink `#1A1A1E`, muted `#6B6B76`, accent `#4F46E5` (indigo), and per-source brand colors. Set base font (Inter via `next/font`), antialiasing, and a soft shadow token.
- [ ] **Step 6:** Replace `app/page.tsx` with a placeholder `export default function Page(){return <main>Helix</main>}`.
- [ ] **Step 7:** Verify: `npm run build` succeeds and `npm test` runs (0 tests OK). Commit: `chore: scaffold next.js + tailwind + tooling`.

---

### Task 1: Mock corpus — people & sources

**Files:**
- Create: `lib/data/types.ts`, `lib/data/people.ts`, `lib/data/sources.ts`
- Test: `lib/data/__tests__/corpus.test.ts`

**Interfaces:**
- Produces:
  - `type SourceType = 'slack'|'drive'|'notion'|'confluence'|'jira'|'github'|'sop'`
  - `interface Person { id:string; name:string; role:string; initials:string; color:string }`
  - `interface Source { id:SourceType; type:SourceType; name:string; brandColor:string; status:'connected'|'syncing'|'disabled'; lastSync:string; docCount:number }`
  - `export const PEOPLE: Person[]`, `export const SOURCES: Source[]`, `getPerson(id):Person`.

- [ ] **Step 1:** Write `lib/data/types.ts` with `SourceType`, `Person`, `Source`, and `DocKind = 'message'|'doc'|'page'|'ticket'|'pr'|'readme'|'sop'`, and `Document`, `Scenario`, `AnswerBlock`, `Citation`, `ActivityItem` interfaces (full shapes from spec §6).
- [ ] **Step 2:** Write failing test `corpus.test.ts`: assert `SOURCES.length === 7`, every `SourceType` present exactly once, `getPerson('maya')` returns Maya Chen, and all `Source.docCount > 0`.
- [ ] **Step 3:** Run `npm test` — expect FAIL (modules missing).
- [ ] **Step 4:** Implement `people.ts` (8–10 people incl. `maya`, plus eng/HR/PM cast) and `sources.ts` (all 7 with brand colors: slack `#4A154B`, drive `#1FA463`, notion `#000000`, confluence `#172B4D`, jira `#0052CC`, github `#1F2328`, sop `#4F46E5`; realistic `lastSync` + `docCount`). Add `getPerson`.
- [ ] **Step 5:** Run `npm test` — expect PASS. Commit: `feat(data): add people and sources corpus`.

---

### Task 2: Mock corpus — documents

**Files:**
- Create: `lib/data/documents.ts`
- Test: extend `lib/data/__tests__/corpus.test.ts`

**Interfaces:**
- Consumes: `Document`, `SourceType`, `PEOPLE`.
- Produces: `export const DOCUMENTS: Document[]`, `getDocument(id):Document|undefined`, `getDocumentsBySource(type):Document[]`.

- [ ] **Step 1:** Write failing test: every `Document.authorId` exists in `PEOPLE`; every `Document.sourceType` is one of the 7; at least 3 docs per source type; ids unique.
- [ ] **Step 2:** Run `npm test` — expect FAIL.
- [ ] **Step 3:** Author ~25–30 cross-referenced documents covering the 4 scenarios: e.g. `sop-dev-setup`, `gh-readme-platform`, `slack-eng-setup`, `notion-handbook-pto`, `confluence-pto`, `slack-hr-pto`, `drive-platform-sync-notes`, `notion-adr-postgres`, `jira-DATA-412`, `gh-pr-1287`, `slack-arch-postgres-debate`, plus extra docs per source for fallback realism. Each has realistic `title`, `snippet`, `body`, `authorId`, ISO `timestamp`, `url`, `kind`.
- [ ] **Step 4:** Run `npm test` — expect PASS. Commit: `feat(data): add cross-referenced document corpus`.

---

### Task 3: Scenarios + engine (matcher, relative time)

**Files:**
- Create: `lib/data/scenarios.ts`, `lib/engine/match.ts`, `lib/engine/time.ts`
- Test: `lib/engine/__tests__/match.test.ts`, `lib/engine/__tests__/time.test.ts`

**Interfaces:**
- Consumes: `Scenario`, `DOCUMENTS`, `SOURCES`.
- Produces:
  - `export const SCENARIOS: Scenario[]` (4 showcase scenarios).
  - `matchScenario(query:string): { scenario: Scenario; confident: boolean }` — keyword score; `confident=false` triggers fallback.
  - `buildFallback(query:string, enabled:SourceType[]): Scenario` — assembles an answer from top-matching `DOCUMENTS` filtered by enabled sources.
  - `relativeTime(iso:string, now?:Date): string` — e.g. "2 days ago".

- [ ] **Step 1:** Write failing `match.test.ts`: `matchScenario('what is our pto policy')` → policy scenario, `confident===true`; `matchScenario('how do I set up my dev environment')` → onboarding; `matchScenario('asdfqwer nonsense')` → `confident===false`. Write failing `time.test.ts`: `relativeTime` fixed-`now` cases ("just now", "5 minutes ago", "2 days ago", "3 weeks ago").
- [ ] **Step 2:** Run `npm test` — expect FAIL.
- [ ] **Step 3:** Implement `time.ts` (`relativeTime`), `scenarios.ts` (4 scenarios with `keywords`, ordered `blocks` containing inline citation markers like `[[1]]`, `citations` → document ids, `followUps`), and `match.ts` (normalize + keyword overlap scoring with a confidence threshold; `buildFallback` picks top docs by keyword overlap among enabled sources and produces a generic "Here's what I found across your workspace" block set).
- [ ] **Step 4:** Run `npm test` — expect PASS. Commit: `feat(engine): scenario matcher, fallback, relative time`.

---

### Task 4: Streaming API route `/api/ask`

**Files:**
- Create: `app/api/ask/route.ts`, `lib/engine/stream.ts` (shared event types + client parser)
- Test: `lib/engine/__tests__/stream.test.ts`, `app/api/ask/__tests__/route.test.ts`

**Interfaces:**
- Consumes: `matchScenario`, `buildFallback`, `getDocument`, `relativeTime`.
- Produces:
  - Event union `AskEvent = {type:'thinking', sources:SourceType[]} | {type:'token', value:string} | {type:'citations', citations:CitationView[]} | {type:'followups', items:string[]} | {type:'done'}`.
  - `CitationView = { index:number; sourceType:SourceType; title:string; snippet:string; author:string; timestamp:string; relative:string; url:string; kind:DocKind }`.
  - `POST /api/ask` body `{ query:string; enabledSources:SourceType[] }` → `ReadableStream` of newline-delimited JSON `AskEvent`s.
  - `parseAskStream(response:Response, onEvent:(e:AskEvent)=>void): Promise<void>` (client helper).

- [ ] **Step 1:** Write failing `stream.test.ts` for `parseAskStream` against a mocked NDJSON `ReadableStream` (feed two chunks split mid-line; assert events parsed in order). Write failing `route.test.ts` importing the route's `resolveAnswer(query, enabled)` pure helper: asserts the PTO query yields blocks + ≥2 citations, and a disabled-source query excludes that source's citations.
- [ ] **Step 2:** Run `npm test` — expect FAIL.
- [ ] **Step 3:** Implement `stream.ts` (event types + `parseAskStream` with a buffered line reader) and `route.ts`: export `resolveAnswer` (pure: query+enabled → {sources, tokens, citations, followups}) and a `POST` handler that streams `thinking` → token chunks (split answer into ~3–6 char chunks, `await` ~12ms each via a delay) → `citations` → `followups` → `done`. Mark `export const runtime = 'nodejs'`.
- [ ] **Step 4:** Run `npm test` — expect PASS. Manually `curl -N -X POST localhost:3000/api/ask -d '{"query":"pto","enabledSources":["notion","slack","confluence"]}'` after `npm run dev` to eyeball streaming. Commit: `feat(api): streaming /api/ask route`.

---

### Task 5: Session store + app providers

**Files:**
- Create: `lib/store.ts`, `app/providers.tsx`, `lib/utils.ts` (cn helper)
- Modify: `app/layout.tsx` (wrap in providers)
- Test: `lib/__tests__/store.test.ts`

**Interfaces:**
- Produces: Zustand `useAppStore` with `{ conversations: Conversation[]; sources: Source[]; activity: ActivityItem[]; saved: SavedAnswer[]; ask(query):id; toggleSource(type); saveAnswer(...); enabledSourceTypes():SourceType[] }`. `cn(...classes)` util.
- Consumes: `SOURCES`, `ActivityItem`.

- [ ] **Step 1:** Write failing `store.test.ts`: initial `sources` equals `SOURCES`; `toggleSource('jira')` flips its status to `disabled` and back; `enabledSourceTypes()` excludes disabled; `ask('pto')` appends an activity item.
- [ ] **Step 2:** Run `npm test` — expect FAIL.
- [ ] **Step 3:** Implement `lib/utils.ts` (`cn` via clsx+tailwind-merge), `lib/store.ts` (Zustand store; conversation type holds query + streamed message + citations + followups + status), and `app/providers.tsx` (client component; mounts ⌘K palette + store hydration). Wrap `app/layout.tsx`.
- [ ] **Step 4:** Run `npm test` — expect PASS. Commit: `feat(state): session store + providers`.

---

### Task 6: Design system primitives + app shell (USE frontend-design skill)

**Files:**
- Create: `components/ui/` (`Avatar.tsx`, `Badge.tsx`, `IconButton.tsx`, `Card.tsx`, `Tooltip.tsx`), `components/SourceIcon.tsx`, `components/shell/Sidebar.tsx`, `components/shell/TopBar.tsx`, `components/shell/AppShell.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `SOURCES`, `useAppStore`, `cn`.
- Produces: `<AppShell>{children}</AppShell>`; `<SourceIcon type size/>` (brand SVG per source); shared UI primitives.

- [ ] **Step 1:** Invoke **frontend-design** skill for aesthetic direction (light-enterprise).
- [ ] **Step 2:** Build `SourceIcon` with crisp inline SVGs + brand colors for all 7 sources.
- [ ] **Step 3:** Build UI primitives (Avatar with initials+color, Badge, IconButton, Card, Tooltip).
- [ ] **Step 4:** Build `Sidebar` (Helix wordmark+logo, nav Ask/Connections/Activity with active state, live source list with status dots + counts) and `TopBar` (Northwind workspace switcher, ⌘K hint pill, Maya avatar). Compose in `AppShell` (fixed sidebar + scroll content). Use `next/link` + `usePathname` for active nav.
- [ ] **Step 5:** Verify visually via `npm run dev` (screenshot). Commit: `feat(ui): design system + app shell`.

---

### Task 7: Ask home page (USE frontend-design skill)

**Files:**
- Create: `app/page.tsx` (Ask home), `components/ask/Composer.tsx`, `components/ask/ScenarioChips.tsx`, `components/ask/Greeting.tsx`, `components/ask/RecentAnswers.tsx`
- Modify: route to conversation on submit.

**Interfaces:**
- Consumes: `SCENARIOS`, `useAppStore`, `AppShell`.
- Produces: home view; submitting a query calls `useAppStore.ask` and navigates to `/c/[id]`.

- [ ] **Step 1:** Build time-aware `Greeting` ("Good morning, Maya").
- [ ] **Step 2:** Build `Composer` (large rounded input, send button, Enter-to-send, focus ring, placeholder "Ask anything about Northwind…").
- [ ] **Step 3:** Build `ScenarioChips` from the 4 `SCENARIOS.sampleQuery` (clicking fills+submits).
- [ ] **Step 4:** Build `RecentAnswers` from store history (empty state when none).
- [ ] **Step 5:** Wire `app/page.tsx` to compose these inside `AppShell`. Verify visually. Commit: `feat(ui): ask home page`.

---

### Task 8: Conversation view — thinking, streaming, citations, sources (USE frontend-design skill)

**Files:**
- Create: `app/c/[id]/page.tsx`, `components/convo/ThinkingState.tsx`, `components/convo/AnswerStream.tsx`, `components/convo/CitationMarker.tsx`, `components/convo/SourcesRail.tsx`, `components/convo/SourceCard.tsx`, `components/convo/FollowUps.tsx`, `components/convo/Feedback.tsx`, `lib/useAsk.ts`
- Test: `lib/__tests__/render-citations.test.ts`

**Interfaces:**
- Consumes: `parseAskStream`, `useAppStore`, `SourceIcon`, `relativeTime`, `CitationView`.
- Produces:
  - `useAsk(conversationId)` hook: POSTs to `/api/ask`, consumes the stream, updates store (`thinking` → streamed text → `citations`/`followups` → `done`).
  - `renderAnswer(text, citations)` util converting `[[n]]` markers into `<CitationMarker>` nodes interleaved with text.

- [ ] **Step 1:** Write failing `render-citations.test.ts`: `renderAnswer('See [[1]] and [[2]].', cites)` yields nodes with 2 citation markers referencing indices 1 and 2.
- [ ] **Step 2:** Run `npm test` — expect FAIL. Implement `renderAnswer`. Run — PASS.
- [ ] **Step 3:** Build `ThinkingState` (animated "Searching Slack · Drive · Notion…" with source pills lighting up sequentially via `motion`).
- [ ] **Step 4:** Build `AnswerStream` (renders streamed text with a blinking cursor while streaming; markdown-ish paragraph/bullet support; inline `CitationMarker` superscripts with hover preview).
- [ ] **Step 5:** Build `SourcesRail` + `SourceCard` (expandable: source icon, title, snippet, author avatar, relative time, "Open in {source}" deep link that no-ops/opens `#`).
- [ ] **Step 6:** Build `FollowUps` (clickable chips → new conversation) and `Feedback` (👍/👎 + Save).
- [ ] **Step 7:** Wire `app/c/[id]/page.tsx` + `useAsk`. Verify each of the 4 scenarios end-to-end visually. Commit: `feat(ui): conversation view with streaming + citations`.

---

### Task 9: ⌘K command palette (USE frontend-design skill)

**Files:**
- Create: `components/CommandPalette.tsx`
- Modify: `app/providers.tsx` (mount + global ⌘K / Ctrl+K listener)

**Interfaces:**
- Consumes: `cmdk`, `SCENARIOS`, `SOURCES`, store recent queries, `useRouter`.
- Produces: global palette toggled by ⌘K/Esc with groups: Scenarios, Sources, Recent.

- [ ] **Step 1:** Build `CommandPalette` with `cmdk` (groups + icons + keyboard nav); selecting a scenario submits it; selecting a source navigates to Connections; selecting a recent query reopens it.
- [ ] **Step 2:** Add global keydown (⌘K/Ctrl+K toggle, Esc close) in providers.
- [ ] **Step 3:** Verify open/close + actions. Commit: `feat(ui): command palette`.

---

### Task 10: Connections page (USE frontend-design skill)

**Files:**
- Create: `app/connections/page.tsx`, `components/connections/ConnectorCard.tsx`

**Interfaces:**
- Consumes: `useAppStore` (`sources`, `toggleSource`), `SourceIcon`, `relativeTime`.
- Produces: grid of 7 connector cards with status, last sync, doc count, enable/disable toggle.

- [ ] **Step 1:** Build `ConnectorCard` (brand icon, name, status badge, "Last synced …", doc count, toggle switch). Disabled state visibly greys the card.
- [ ] **Step 2:** Build `app/connections/page.tsx` grid + header ("7 sources connected · X,XXX documents indexed"). Toggling updates store and thereby fallback citations.
- [ ] **Step 3:** Verify toggling a source then asking a fallback query excludes it. Commit: `feat(ui): connections page`.

---

### Task 11: Activity page + seed data (USE frontend-design skill)

**Files:**
- Create: `app/activity/page.tsx`, `components/activity/ActivityFeed.tsx`, `lib/data/activity.ts`

**Interfaces:**
- Consumes: `useAppStore` (`activity`, `saved`), `PEOPLE`, `relativeTime`.
- Produces: seeded `SEED_ACTIVITY: ActivityItem[]` (teammates' queries) merged with session activity; saved-answers list.

- [ ] **Step 1:** Author `SEED_ACTIVITY` (~8 believable teammate queries with people + timestamps).
- [ ] **Step 2:** Build `ActivityFeed` (avatar, person, query, relative time, source chips) and `app/activity/page.tsx` with two sections: "Recent activity" (seed + session) and "Saved answers".
- [ ] **Step 3:** Verify. Commit: `feat(ui): activity page`.

---

### Task 12: Final polish, README, full verification (USE frontend-design skill)

**Files:**
- Create: `README.md`
- Modify: any rough edges found.

- [ ] **Step 1:** Cross-check all four scenarios stream correctly with correct citations; check empty states, disabled connectors, keyboard nav, hover previews, skeletons.
- [ ] **Step 2:** Polish pass (spacing, typography, motion timing, favicon/logo, page titles/metadata) using frontend-design.
- [ ] **Step 3:** Write `README.md` (what it is, the demo disclaimer "all data is fictional / no real integrations", how to run, the 4 things to try, ⌘K tip).
- [ ] **Step 4:** Run `npm run build` (must pass) and `npm test` (all pass). Take final screenshots. Commit: `feat: final polish + README`.

---

## Self-Review

**Spec coverage:** §1 purpose → Tasks 0–12; §2 fiction (Northwind/Helix/Maya) → Global Constraints + Tasks 1–2; §3 architecture (data/engine/stream/store/libs) → Tasks 1–5; §4 screens → Tasks 6–11; §5 four scenarios → Task 3 + verified Task 8; §6 data model → Tasks 1–3; §7 authenticity (relative time, skeletons, cursor, hover, keyboard, disabled states, brand colors, latency) → Tasks 3,4,6,8,9,10; §8 testing (matcher, parser, formatter, smoke, disabled-connector) → Tasks 1–5,8; §9 out-of-scope respected. No gaps.

**Placeholder scan:** No TBD/TODO; UI tasks defer aesthetic *execution* to frontend-design by design, but each lists concrete components, props, and behaviors. Logic tasks carry real test assertions.

**Type consistency:** `SourceType`, `Source`, `Person`, `Document`, `Scenario`, `AskEvent`, `CitationView` defined in Tasks 1/4 and referenced consistently downstream. `enabledSourceTypes()`/`enabledSources` naming aligned between store (Task 5) and API (Task 4). `relativeTime`, `matchScenario`, `buildFallback`, `resolveAnswer`, `parseAskStream`, `renderAnswer` names consistent across tasks.
