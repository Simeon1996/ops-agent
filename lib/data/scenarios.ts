import type { Scenario, SourceType } from "./types";
import { getDocument } from "./documents";

// The four hand-authored showcase answers. Inline markers like [[1]] reference
// `citations` by 1-based index. Keep keywords distinctive so the matcher only
// fires confidently on clearly on-topic queries.

export const SCENARIOS: Scenario[] = [
  {
    id: "onboarding",
    category: "Onboarding",
    title: "Set up your dev environment",
    sampleQuery: "How do I set up my dev environment?",
    keywords: [
      "set up",
      "setup",
      "dev environment",
      "development environment",
      "local environment",
      "onboard",
      "onboarding",
      "bootstrap",
      "getting started",
      "new engineer",
      "first week",
    ],
    citations: [
      "sop-dev-setup",
      "gh-readme-platform",
      "slack-eng-setup",
      "notion-eng-onboarding",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Here's the fastest path to a working local build of the Northwind platform, pulled from the engineering runbook and the platform README.[[1]][[2]]",
      },
      { type: "heading", text: "Setup steps" },
      {
        type: "bullets",
        items: [
          "Request access in #it-access — repo and Jira access are auto-granted on team assignment.[[1]]",
          "Install Node 20, pnpm 9, and Docker Desktop, then clone `northwind/platform`.[[2]]",
          "Run `make bootstrap` (installs deps, starts Postgres + Redis, runs migrations), then `pnpm dev` — API on :4000, web on :3000.[[1]][[2]]",
          "Copy `.env.example` to `.env` and pull secrets from the 1Password “Eng — Local” vault.[[1]]",
        ],
      },
      { type: "heading", text: "If bootstrap fails on the Postgres step" },
      {
        type: "paragraph",
        text: "This is the most common snag — you almost certainly have a local Postgres already on port 5432. Stop it (`brew services stop postgresql`) or set `PG_PORT` in your `.env`. It bit enough people that it's now documented in both the README and the SOP.[[3]]",
      },
      {
        type: "paragraph",
        text: "Your full first-week checklist — starter PR, on-call shadowing, and your assigned buddy — lives on the engineering onboarding page.[[4]]",
      },
    ],
    followUps: [
      "How do I request access to production?",
      "Where is the incident response runbook?",
      "What's our release and deployment process?",
    ],
  },

  {
    id: "pto",
    category: "Policy lookup",
    title: "PTO & time-off policy",
    sampleQuery: "What's our PTO policy?",
    keywords: [
      "pto",
      "paid time off",
      "time off",
      "vacation",
      "annual leave",
      "days off",
      "accrue",
      "accrual",
      "rollover",
      "roll over",
      "holiday policy",
    ],
    citations: [
      "notion-handbook-pto",
      "confluence-pto",
      "slack-hr-pto",
      "drive-benefits-overview",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Full-time employees get **20 days of PTO per year** plus 10 company holidays, with unlimited sick leave tracked separately.[[1]][[4]]",
      },
      { type: "heading", text: "The essentials" },
      {
        type: "bullets",
        items: [
          "Accrual: about 1.67 days per month (20/year), accrued monthly.[[2]]",
          "Rollover: up to 5 unused days carry into next year; anything above that is paid out in December.[[1]][[3]]",
          "Requests: submit in Rippling at least 2 weeks ahead for blocks longer than 3 days. Your manager approves and People Ops is cc'd automatically.[[1]]",
        ],
      },
      {
        type: "paragraph",
        text: "For the fuller picture, parental leave is 16 weeks fully paid for primary caregivers (8 for secondary) and bereavement is up to 5 days — the Confluence HR page is the source of truth the handbook points to.[[2]]",
      },
    ],
    followUps: [
      "How do I request time off?",
      "What's the parental leave policy?",
      "What's our expense policy?",
    ],
  },

  {
    id: "platform-sync",
    category: "Meeting summary",
    title: "Summarize the last platform sync",
    sampleQuery: "Summarize the last platform sync",
    keywords: [
      "platform sync",
      "platform weekly",
      "last sync",
      "summarize the",
      "meeting notes",
      "action items",
      "standup recap",
      "sync notes",
      "summary of the sync",
    ],
    citations: [
      "drive-platform-sync-notes",
      "notion-platform-roadmap",
      "jira-PLAT-318",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Here's the recap of the latest **Platform Weekly Sync** (Jordan, Diego, Priya, Nina, and Aisha attended).[[1]]",
      },
      { type: "heading", text: "Decisions" },
      {
        type: "bullets",
        items: [
          "Ship read-replicas to 100% by Friday.[[1]]",
          "Freeze schema changes during the cutover window — now reflected on the Q3 roadmap.[[2]]",
          "Adopt the new on-call escalation policy from the incident runbook.[[1]]",
        ],
      },
      { type: "heading", text: "Action items" },
      {
        type: "bullets",
        items: [
          "**Diego** — finish the read-replica cutover by Friday.[[1]]",
          "**Nina** — throttle the search indexer and add a p99 alert (PLAT-318).[[3]]",
          "**Aisha** — add the freeze window to the roadmap.[[2]]",
        ],
      },
      {
        type: "paragraph",
        text: "Context for the indexer work: last week's search reindex spiked API p99 latency, which is what PLAT-318 is addressing.[[3]]",
      },
    ],
    followUps: [
      "What is PLAT-318?",
      "What's on the Q3 platform roadmap?",
      "Why did p99 latency spike?",
    ],
  },

  {
    id: "postgres-decision",
    category: "Decision history",
    title: "Why we chose Postgres over Mongo",
    sampleQuery: "Why did we choose Postgres over Mongo?",
    keywords: [
      "postgres",
      "postgresql",
      "mongo",
      "mongodb",
      "primary datastore",
      "primary store",
      "database decision",
      "why did we choose",
      "adr-014",
      "adr 014",
      "data store",
    ],
    citations: [
      "notion-adr-postgres",
      "slack-arch-postgres-debate",
      "jira-DATA-412",
      "gh-pr-1287",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Short version: **billing and entitlements are inherently relational, and we valued transactional integrity over schema flexibility** — so the platform's primary store is PostgreSQL. The reasoning is captured in ADR-014.[[1]]",
      },
      { type: "heading", text: "How the decision was made" },
      {
        type: "bullets",
        items: [
          "It started as a debate in #architecture — Diego favored Mongo to move fast early, but Liam argued consistency matters more for billing, and JSONB covers the semi-structured fields.[[2]]",
          "Priya wrote it up as ADR-014 (Accepted): Postgres for transactions and ecosystem, JSONB for the squishy fields, revisit only if document-heavy workloads come to dominate.[[1]]",
          "The migration was tracked in DATA-412 and implemented in PR #1287 with a dual-write, zero-downtime cutover.[[3]][[4]]",
        ],
      },
      {
        type: "paragraph",
        text: "The consequences we accepted: invest in PgBouncer connection pooling and read-replicas for scale — both now part of the data architecture.[[1]]",
      },
    ],
    followUps: [
      "What does ADR-014 say?",
      "How was the Postgres migration done?",
      "What's our current data architecture?",
    ],
  },
];

const SCENARIOS_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));

export function getScenario(id: string): Scenario | undefined {
  return SCENARIOS_BY_ID.get(id);
}

/** Distinct source types a scenario draws on, in citation order. */
export function scenarioSourceTypes(scenario: Scenario): SourceType[] {
  const seen = new Set<SourceType>();
  for (const docId of scenario.citations) {
    const doc = getDocument(docId);
    if (doc) seen.add(doc.sourceType);
  }
  return [...seen];
}
