import type { ActivityItem } from "./types";
import { isoAgo, minutes, hours, days } from "../time";

// Believable teammate activity so the workspace feels lived-in and multi-user.
// Session queries (from the current user) are prepended to this at runtime.
export const SEED_ACTIVITY: ActivityItem[] = [
  {
    id: "seed-1",
    personId: "aisha",
    query: "What's on the Q3 platform roadmap?",
    timestamp: isoAgo(minutes(8)),
    sourceTypes: ["notion", "jira"],
  },
  {
    id: "seed-2",
    personId: "diego",
    query: "Incident response runbook for elevated 503s",
    timestamp: isoAgo(minutes(26)),
    sourceTypes: ["sop", "confluence", "slack"],
  },
  {
    id: "seed-3",
    personId: "tom",
    query: "Parental leave policy details",
    timestamp: isoAgo(hours(1) + 10),
    sourceTypes: ["confluence", "notion"],
  },
  {
    id: "seed-4",
    personId: "priya",
    query: "Why did we choose Postgres over Mongo?",
    timestamp: isoAgo(hours(3)),
    sourceTypes: ["notion", "github", "jira", "slack"],
  },
  {
    id: "seed-5",
    personId: "nina",
    query: "How do I add read-replica routing to the data layer?",
    timestamp: isoAgo(hours(5)),
    sourceTypes: ["jira", "github"],
  },
  {
    id: "seed-6",
    personId: "raj",
    query: "Access request SLA for production secrets",
    timestamp: isoAgo(hours(7)),
    sourceTypes: ["sop"],
  },
  {
    id: "seed-7",
    personId: "jordan",
    query: "Summarize the last platform sync",
    timestamp: isoAgo(days(1)),
    sourceTypes: ["drive", "notion", "jira"],
  },
  {
    id: "seed-8",
    personId: "sara",
    query: "What's our expense reimbursement limit?",
    timestamp: isoAgo(days(1) + hours(4)),
    sourceTypes: ["drive", "notion"],
  },
];
