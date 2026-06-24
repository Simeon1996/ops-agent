import type { Document, SourceType } from "./types";
import { isoAgo, hours, days, weeks } from "../time";

// A small but internally consistent knowledge base. Documents cross-reference
// each other (an ADR cites a Jira ticket that links a GitHub PR discussed in a
// Slack thread) so answers can stitch sources together believably.
//
// `timestamp` is computed relative to "now" so ages always read naturally.

export const DOCUMENTS: Document[] = [
  // ───────────────────────────── Onboarding ──────────────────────────────
  {
    id: "sop-dev-setup",
    sourceType: "sop",
    kind: "sop",
    title: "SOP — Engineering Dev Environment Setup",
    snippet:
      "Step-by-step runbook to get a new engineer building the platform locally within an hour.",
    body: "1. Request access in #it-access (see SOP — Access Requests). 2. Install Node 20, pnpm, and Docker Desktop. 3. Clone northwind/platform and run `make bootstrap`. 4. Copy `.env.example` to `.env` and pull secrets from 1Password vault 'Eng — Local'. 5. Run `pnpm dev`; the API comes up on :4000 and the web app on :3000. If `make bootstrap` fails on the Postgres step, see the troubleshooting note in the platform README.",
    authorId: "diego",
    timestamp: isoAgo(weeks(3)),
    url: "https://helix.northwind.com/sops/dev-environment-setup",
    location: "Runbooks",
    badge: "v4 · current",
  },
  {
    id: "gh-readme-platform",
    sourceType: "github",
    kind: "readme",
    title: "northwind/platform — README.md",
    snippet:
      "Monorepo for the Northwind platform (API, workers, web). Prerequisites, bootstrap, and common scripts.",
    body: "## Getting started\n\nPrereqs: Node 20+, pnpm 9, Docker. Run `make bootstrap` to install deps, start Postgres + Redis via docker-compose, and run migrations. Use `pnpm dev` to start everything with hot reload.\n\nTroubleshooting: if the Postgres container exits immediately, you likely have a local Postgres on :5432 — stop it or set `PG_PORT` in `.env`. See SOP — Dev Environment Setup for the full walkthrough.",
    authorId: "diego",
    timestamp: isoAgo(days(9)),
    url: "https://github.com/northwind/platform#readme",
    location: "northwind/platform",
    badge: "main",
  },
  {
    id: "slack-eng-setup",
    sourceType: "slack",
    kind: "message",
    title: "#engineering — “make bootstrap fails on the postgres step”",
    snippet:
      "Jordan: classic — kill your local postgres or set PG_PORT in .env. We should pin this in the README.",
    body: "Maya: New here 👋 `make bootstrap` dies at the postgres step, container exits with code 1.\nJordan Park: classic — you almost certainly have a local Postgres on 5432. Either stop it (`brew services stop postgresql`) or set PG_PORT=5433 in your .env.\nDiego Alvarez: I added a troubleshooting note to the README + the dev-setup SOP so this stops biting people.",
    authorId: "jordan",
    timestamp: isoAgo(days(8)),
    url: "https://northwind.slack.com/archives/C03ENG/p1718900000",
    location: "#engineering",
  },
  {
    id: "notion-eng-onboarding",
    sourceType: "notion",
    kind: "page",
    title: "Engineering Onboarding Checklist",
    snippet:
      "Your first week: access, dev setup, first PR, on-call shadowing, and who to ask for what.",
    body: "Day 1: accept GitHub + Jira invites, set up dev environment (see the SOP), post an intro in #general. Day 2–3: ship a starter PR from the `good-first-issue` label. Week 1: shadow an on-call rotation and read the incident-response runbook. Buddy assignments are in the table below.",
    authorId: "jordan",
    timestamp: isoAgo(weeks(2)),
    url: "https://www.notion.so/northwind/Engineering-Onboarding-Checklist-7c1a",
    location: "Engineering Handbook",
    badge: "Updated",
  },

  // ─────────────────────────── Policy: PTO ────────────────────────────────
  {
    id: "notion-handbook-pto",
    sourceType: "notion",
    kind: "page",
    title: "People Handbook — Time Off & PTO",
    snippet:
      "Full-time employees accrue 20 days of PTO per year, plus 10 company holidays. Unlimited sick leave.",
    body: "Full-time employees accrue 20 days (160 hours) of paid time off per year, accrued monthly. Up to 5 unused days roll over into the next year; the rest is paid out. Sick leave is separate and not capped. Submit requests in Rippling at least 2 weeks ahead for blocks longer than 3 days. Managers approve; People Ops is cc'd automatically.",
    authorId: "sara",
    timestamp: isoAgo(weeks(6)),
    url: "https://www.notion.so/northwind/People-Handbook-Time-Off-PTO-44de",
    location: "People Handbook",
    badge: "v3 · current",
  },
  {
    id: "confluence-pto",
    sourceType: "confluence",
    kind: "page",
    title: "HR / Leave & Time Off Policy",
    snippet:
      "Detailed accrual table, rollover rules, and the approval workflow for PTO, sick, and parental leave.",
    body: "Accrual: 1.67 days/month for full-time staff (20/yr). Rollover cap: 5 days. Parental leave: 16 weeks fully paid for primary caregivers, 8 weeks for secondary. Bereavement: up to 5 days. The approval workflow routes to your direct manager, then auto-notifies People Ops. This page is the source of truth referenced by the People Handbook.",
    authorId: "tom",
    timestamp: isoAgo(weeks(5)),
    url: "https://northwind.atlassian.net/wiki/spaces/HR/pages/204881/Leave-Time-Off",
    location: "HR Space",
    badge: "Reviewed",
  },
  {
    id: "slack-hr-pto",
    sourceType: "slack",
    kind: "message",
    title: "#hr-policies — “does PTO roll over?”",
    snippet:
      "Sara: up to 5 days roll over, the rest is paid out at year end. Handbook link in thread.",
    body: "Aisha: quick one — do unused PTO days roll over or do I lose them?\nSara Lindqvist: up to 5 days carry into next year, anything above that is paid out in your December cheque. Full details in the People Handbook → Time Off. 🌴",
    authorId: "sara",
    timestamp: isoAgo(days(4)),
    url: "https://northwind.slack.com/archives/C04HR/p1719100000",
    location: "#hr-policies",
  },
  {
    id: "drive-benefits-overview",
    sourceType: "drive",
    kind: "doc",
    title: "Northwind Benefits Overview 2026.pdf",
    snippet:
      "One-pager covering PTO, health, retirement match, learning budget, and remote stipend.",
    body: "Time off: 20 PTO days + 10 holidays + unlimited sick. Health: 100% premium covered for employee, 75% for dependents. 401(k): 4% match. Learning: $1,500/yr. Remote stipend: $500 home-office + $60/mo internet. Questions → People Ops.",
    authorId: "tom",
    timestamp: isoAgo(weeks(8)),
    url: "https://drive.google.com/file/d/1Bf4benefits2026/view",
    location: "People Ops / Benefits",
  },

  // ──────────────────── Meeting summary: platform sync ────────────────────
  {
    id: "drive-platform-sync-notes",
    sourceType: "drive",
    kind: "doc",
    title: "Platform Weekly Sync — Notes (latest)",
    snippet:
      "Decisions on the read-replica rollout, the search reindex, and Q3 reliability goals. Action items assigned.",
    body: "Attendees: Jordan, Diego, Priya, Nina, Aisha.\n\nDiscussion:\n• Read-replica rollout is at 60%; remaining services cut over next week (owner: Diego).\n• Search reindex caused elevated p99 — Nina to throttle the indexer (PLAT-318).\n• Agreed to freeze schema changes during the cutover window.\n\nDecisions:\n• Ship read-replicas to 100% by Friday.\n• Adopt the new on-call escalation policy from the incident runbook.\n\nAction items:\n1. Diego — finish replica cutover (Fri).\n2. Nina — throttle indexer + add p99 alert (PLAT-318).\n3. Aisha — update roadmap with the freeze window.",
    authorId: "jordan",
    timestamp: isoAgo(days(2)),
    url: "https://drive.google.com/file/d/1PlatSyncNotes/view",
    location: "Engineering / Meetings",
    badge: "Latest",
  },
  {
    id: "notion-platform-roadmap",
    sourceType: "notion",
    kind: "page",
    title: "Platform Roadmap — Q3",
    snippet:
      "Reliability quarter: read-replicas, search reindex, p99 latency target of 250ms, schema-change freeze window.",
    body: "Theme: reliability. Key results: read-replicas to 100%, search p99 < 250ms, zero Sev-1s. The schema-change freeze (Jun) is tracked here per the latest platform sync. Owner: Jordan. Linked epics: PLAT-318 (indexer throttling), PLAT-301 (replica rollout).",
    authorId: "aisha",
    timestamp: isoAgo(days(2)),
    url: "https://www.notion.so/northwind/Platform-Roadmap-Q3-9a02",
    location: "Product / Roadmap",
    badge: "Updated",
  },
  {
    id: "jira-PLAT-318",
    sourceType: "jira",
    kind: "ticket",
    title: "PLAT-318 — Throttle search indexer and add p99 alert",
    snippet:
      "Indexer reindex spiked API p99. Add rate limiting + a p99 latency alert at 250ms.",
    body: "Reported after the search reindex caused elevated p99 latency (see Platform Weekly Sync notes). Acceptance: indexer respects a configurable QPS cap; Grafana alert fires when p99 > 250ms for 5m. Assignee: Nina. Linked to Platform Roadmap Q3.",
    authorId: "nina",
    timestamp: isoAgo(days(1)),
    url: "https://northwind.atlassian.net/browse/PLAT-318",
    location: "PLAT-318",
    badge: "In Progress",
  },

  // ───────────────── Decision history: Postgres vs Mongo ──────────────────
  {
    id: "notion-adr-postgres",
    sourceType: "notion",
    kind: "page",
    title: "ADR-014 — Primary datastore: PostgreSQL over MongoDB",
    snippet:
      "We chose PostgreSQL for the platform's primary store. Context, options, decision, and consequences.",
    body: "Status: Accepted.\n\nContext: We needed a primary store for the platform's transactional data with strong consistency and relational querying for billing and entitlements.\n\nOptions considered: (a) MongoDB — flexible schema, weaker multi-document transactions at the time; (b) PostgreSQL — mature transactions, JSONB for semi-structured needs, strong ecosystem.\n\nDecision: PostgreSQL. The billing model is inherently relational and we value transactional integrity over schema flexibility. JSONB covers the few semi-structured fields. Migration work tracked in DATA-412, implemented in PR #1287, debated in #architecture.\n\nConsequences: We invest in connection pooling (PgBouncer) and read-replicas for scale. Revisit if document-heavy workloads dominate.",
    authorId: "priya",
    timestamp: isoAgo(weeks(7)),
    url: "https://www.notion.so/northwind/ADR-014-PostgreSQL-over-MongoDB-1f77",
    location: "Architecture / ADRs",
    badge: "Accepted",
  },
  {
    id: "jira-DATA-412",
    sourceType: "jira",
    kind: "ticket",
    title: "DATA-412 — Migrate primary store to PostgreSQL",
    snippet:
      "Epic to move the platform's primary datastore from the Mongo prototype to PostgreSQL per ADR-014.",
    body: "Implements ADR-014. Scope: define the relational schema, port the data-access layer, dual-write during migration, backfill, and cut over. Risks: downtime during cutover (mitigated by dual-write). Outcome: completed; primary store is PostgreSQL. Linked PR: northwind/platform #1287.",
    authorId: "nina",
    timestamp: isoAgo(weeks(6)),
    url: "https://northwind.atlassian.net/browse/DATA-412",
    location: "DATA-412",
    badge: "Done",
  },
  {
    id: "gh-pr-1287",
    sourceType: "github",
    kind: "pr",
    title: "northwind/platform #1287 — Replace Mongo data layer with Postgres",
    snippet:
      "Introduces the Postgres schema, repository layer, and dual-write migration path. Closes DATA-412.",
    body: "This PR implements ADR-014 and closes DATA-412. Adds the `db/` schema, a typed repository layer, PgBouncer config, and a dual-write shim for zero-downtime migration. Reviewers debated index strategy; settled on partial indexes for the entitlements table. Merged after 31 comments.",
    authorId: "priya",
    timestamp: isoAgo(weeks(6)),
    url: "https://github.com/northwind/platform/pull/1287",
    location: "northwind/platform",
    badge: "Merged",
  },
  {
    id: "slack-arch-postgres-debate",
    sourceType: "slack",
    kind: "message",
    title: "#architecture — “Mongo vs Postgres for the primary store”",
    snippet:
      "Liam: billing is relational, consistency matters more than schema flexibility here. Let's write the ADR.",
    body: "Priya: leaning Postgres for the primary store — billing + entitlements are relational and we want real transactions.\nDiego: Mongo's easier to start with though.\nLiam O'Brien: agreed it's easier early, but the cost shows up later. Billing is relational, consistency > flexibility here. JSONB covers the squishy fields. Let's capture this as an ADR.\nPriya: on it — ADR-014.",
    authorId: "liam",
    timestamp: isoAgo(weeks(7)),
    url: "https://northwind.slack.com/archives/C05ARCH/p1717400000",
    location: "#architecture",
  },
  {
    id: "confluence-data-arch",
    sourceType: "confluence",
    kind: "page",
    title: "Data Architecture Overview",
    snippet:
      "Current state: PostgreSQL primary with read-replicas, Redis cache, and a search index. Rationale links to ADR-014.",
    body: "The platform uses PostgreSQL as the system of record (see ADR-014 for why), with PgBouncer pooling and read-replicas for scale. Redis backs caching and rate limits. A separate search index serves discovery. Analytics is fed by CDC into the warehouse.",
    authorId: "priya",
    timestamp: isoAgo(weeks(4)),
    url: "https://northwind.atlassian.net/wiki/spaces/ENG/pages/308112/Data-Architecture",
    location: "ENG Space",
    badge: "Reviewed",
  },

  // ─────────────── Supporting / fallback documents (realism) ──────────────
  {
    id: "sop-incident-response",
    sourceType: "sop",
    kind: "sop",
    title: "SOP — Incident Response & On-Call",
    snippet:
      "Severity levels, who to page, comms templates, and the escalation ladder for production incidents.",
    body: "Declare an incident in #incidents with the severity. Sev-1 pages the on-call + EM immediately. Open a bridge, assign an incident commander, post updates every 15 minutes, and write a blameless postmortem within 48h. Escalation ladder and contact rota are in the linked table.",
    authorId: "diego",
    timestamp: isoAgo(weeks(2)),
    url: "https://helix.northwind.com/sops/incident-response",
    location: "Runbooks",
    badge: "v6 · current",
  },
  {
    id: "sop-access-requests",
    sourceType: "sop",
    kind: "sop",
    title: "SOP — Access Requests & Provisioning",
    snippet:
      "How to request access to repos, Jira, cloud, and 1Password vaults, and the approval SLAs.",
    body: "Request access via the #it-access form. Repo and Jira access is auto-granted on team assignment. Cloud (AWS) and production secrets require manager + security approval (SLA: 1 business day). 1Password vault membership is managed by your team lead.",
    authorId: "raj",
    timestamp: isoAgo(weeks(3)),
    url: "https://helix.northwind.com/sops/access-requests",
    location: "Runbooks",
    badge: "v2 · current",
  },
  {
    id: "drive-expense-policy",
    sourceType: "drive",
    kind: "doc",
    title: "Expense & Reimbursement Policy.pdf",
    snippet:
      "What's reimbursable, limits, the approval flow in Ramp, and the monthly submission deadline.",
    body: "Reimbursable: travel, client meals (up to $75/head), software under $100/mo, home-office stipend. Submit receipts in Ramp by the 25th. Anything over $500 needs manager pre-approval. Personal expenses and alcohol-only receipts are not reimbursable.",
    authorId: "tom",
    timestamp: isoAgo(weeks(9)),
    url: "https://drive.google.com/file/d/1ExpensePolicy/view",
    location: "Finance / Policies",
  },
  {
    id: "drive-q3-okrs",
    sourceType: "drive",
    kind: "doc",
    title: "Company OKRs — Q3 2026",
    snippet:
      "Company-level objectives: expand enterprise tier, reach 99.95% uptime, and ship the Helix beta.",
    body: "O1: Land 10 enterprise logos (owner: Sales). O2: Reliability — 99.95% uptime, p99 < 250ms (owner: Platform). O3: Ship Helix internal-knowledge beta to all staff (owner: Aisha). Each KR links to its tracking dashboard.",
    authorId: "aisha",
    timestamp: isoAgo(weeks(3)),
    url: "https://drive.google.com/file/d/1Q3OKRs/view",
    location: "Leadership / OKRs",
  },
  {
    id: "notion-handbook-expenses",
    sourceType: "notion",
    kind: "page",
    title: "People Handbook — Expenses & Equipment",
    snippet:
      "Quick reference for reimbursements, the $1,500 learning budget, and laptop refresh cycle.",
    body: "Reimbursements run through Ramp (see the Finance policy for limits). Learning budget is $1,500/yr — books, courses, conferences. Laptops refresh every 3 years; request early swaps via #it-access if yours is failing.",
    authorId: "sara",
    timestamp: isoAgo(weeks(5)),
    url: "https://www.notion.so/northwind/People-Handbook-Expenses-Equipment-22ab",
    location: "People Handbook",
    badge: "v3 · current",
  },
  {
    id: "confluence-incident-runbook",
    sourceType: "confluence",
    kind: "page",
    title: "Production Incident Runbook",
    snippet:
      "Operational runbook mirroring the SOP: dashboards, common failure modes, and rollback procedures.",
    body: "Links to the key Grafana dashboards, the deploy rollback command (`kubectl rollout undo`), and playbooks for the top failure modes (DB connection exhaustion, cache stampede, bad deploy). Pairs with SOP — Incident Response.",
    authorId: "diego",
    timestamp: isoAgo(weeks(4)),
    url: "https://northwind.atlassian.net/wiki/spaces/ENG/pages/309440/Incident-Runbook",
    location: "ENG Space",
    badge: "Reviewed",
  },
  {
    id: "confluence-release-process",
    sourceType: "confluence",
    kind: "page",
    title: "Release & Deployment Process",
    snippet:
      "How code ships: trunk-based development, CI gates, staged rollout, and the freeze policy.",
    body: "Trunk-based with short-lived branches. CI must be green (tests, typecheck, lint). Deploys are staged (canary → 25% → 100%) with automatic rollback on error-rate regression. Schema-change freezes are announced in #engineering and tracked on the roadmap.",
    authorId: "jordan",
    timestamp: isoAgo(weeks(2)),
    url: "https://northwind.atlassian.net/wiki/spaces/ENG/pages/307001/Release-Process",
    location: "ENG Space",
    badge: "Reviewed",
  },
  {
    id: "jira-SEC-77",
    sourceType: "jira",
    kind: "ticket",
    title: "SEC-77 — Rotate production database credentials",
    snippet:
      "Quarterly rotation of Postgres credentials; move secrets to the managed vault.",
    body: "Routine quarterly rotation. Move DB creds into the managed secrets vault, update PgBouncer, verify zero-downtime via dual-credential window. Owner: Raj. Blocked by nothing; scheduled for the next maintenance window.",
    authorId: "raj",
    timestamp: isoAgo(days(5)),
    url: "https://northwind.atlassian.net/browse/SEC-77",
    location: "SEC-77",
    badge: "To Do",
  },
  {
    id: "jira-DATA-455",
    sourceType: "jira",
    kind: "ticket",
    title: "DATA-455 — Add read-replica routing to the data layer",
    snippet:
      "Route read-only queries to replicas to cut primary load; part of the Q3 reliability push.",
    body: "Follow-up to the Postgres migration. Add a read/write split in the repository layer so analytics and read-heavy endpoints hit replicas. Tracked under the Platform Roadmap Q3. Owner: Nina.",
    authorId: "nina",
    timestamp: isoAgo(days(6)),
    url: "https://northwind.atlassian.net/browse/DATA-455",
    location: "DATA-455",
    badge: "In Progress",
  },
  {
    id: "gh-readme-web",
    sourceType: "github",
    kind: "readme",
    title: "northwind/web — README.md",
    snippet:
      "Customer-facing web app (Next.js). Setup, environment variables, and the component library.",
    body: "Next.js app for the customer dashboard. `pnpm i && pnpm dev`. Talks to the platform API at :4000. Shares the design system from `@northwind/ui`. See northwind/platform for the backend.",
    authorId: "maya",
    timestamp: isoAgo(weeks(1)),
    url: "https://github.com/northwind/web#readme",
    location: "northwind/web",
    badge: "main",
  },
  {
    id: "gh-pr-1402",
    sourceType: "github",
    kind: "pr",
    title: "northwind/platform #1402 — Add p99 latency alert for search",
    snippet:
      "Implements the Grafana p99 alert from PLAT-318 and a configurable indexer QPS cap.",
    body: "Closes part of PLAT-318. Adds a configurable QPS limiter to the indexer and a Grafana alert that pages when p99 > 250ms for 5 minutes. Tested against last week's reindex traffic profile.",
    authorId: "nina",
    timestamp: isoAgo(hours(20)),
    url: "https://github.com/northwind/platform/pull/1402",
    location: "northwind/platform",
    badge: "Open",
  },
  {
    id: "slack-incidents-503",
    sourceType: "slack",
    kind: "message",
    title: "#incidents — “elevated 503s after the search reindex”",
    snippet:
      "Diego: p99 spiked during the reindex. Throttling the indexer, tracking in PLAT-318.",
    body: "Diego Alvarez: seeing elevated 503s + p99 spike, correlates with the search reindex kickoff. Declaring Sev-2.\nNina Volkova: that's the indexer hammering the primary. Throttling now, follow-up in PLAT-318.\nJordan Park: nice catch — let's add the p99 alert so we see this before customers do.",
    authorId: "diego",
    timestamp: isoAgo(days(1)),
    url: "https://northwind.slack.com/archives/C06INC/p1719200000",
    location: "#incidents",
  },
  {
    id: "sop-pto-request",
    sourceType: "sop",
    kind: "sop",
    title: "SOP — Requesting Time Off",
    snippet:
      "How to submit PTO in Rippling, notice periods, and coverage handoff expectations.",
    body: "Submit PTO in Rippling. Give 2 weeks notice for blocks longer than 3 days. For on-call engineers, arrange swap coverage in #on-call before requesting. Your manager approves; People Ops is auto-notified. See the People Handbook for accrual details.",
    authorId: "tom",
    timestamp: isoAgo(weeks(4)),
    url: "https://helix.northwind.com/sops/requesting-time-off",
    location: "Runbooks",
    badge: "v1 · current",
  },
];

const DOCUMENTS_BY_ID = new Map(DOCUMENTS.map((d) => [d.id, d]));

export function getDocument(id: string): Document | undefined {
  return DOCUMENTS_BY_ID.get(id);
}

export function getDocumentsBySource(type: SourceType): Document[] {
  return DOCUMENTS.filter((d) => d.sourceType === type);
}
