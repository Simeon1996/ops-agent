// Core domain types for the Helix demo corpus.
// Everything here is fictional data; no type touches a real integration.

export type SourceType =
  | "slack"
  | "drive"
  | "notion"
  | "confluence"
  | "jira"
  | "github"
  | "sop";

export type SourceStatus = "connected" | "syncing" | "disabled";

export interface Source {
  id: SourceType;
  type: SourceType;
  name: string;
  /** Short human label for the kind of artifact, e.g. "channels", "repos". */
  unit: string;
  brandColor: string;
  status: SourceStatus;
  /** ISO timestamp, computed relative to "now" at load. */
  lastSync: string;
  docCount: number;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  initials: string;
  /** Tailwind-independent hex used for the avatar background. */
  color: string;
}

export type DocKind =
  | "message"
  | "doc"
  | "page"
  | "ticket"
  | "pr"
  | "readme"
  | "sop";

export interface Document {
  id: string;
  sourceType: SourceType;
  kind: DocKind;
  title: string;
  /** One-line preview shown on collapsed source cards. */
  snippet: string;
  /** Longer excerpt shown when a source card is expanded. */
  body: string;
  authorId: string;
  /** ISO timestamp, computed relative to "now" at load. */
  timestamp: string;
  url: string;
  /** Contextual location, e.g. "#engineering", "DATA-412", "platform/api". */
  location?: string;
  /** Status pill, e.g. "Merged", "Done", "v3 · current". */
  badge?: string;
}

export type AnswerBlockType = "paragraph" | "heading" | "bullets";

export interface AnswerBlock {
  type: AnswerBlockType;
  /** For paragraph / heading. May contain inline citation markers like [[1]]. */
  text?: string;
  /** For bullets. Each item may contain inline citation markers like [[1]]. */
  items?: string[];
}

export interface Scenario {
  id: string;
  /** Short label, e.g. "Onboarding". */
  category: string;
  /** Card title on the home screen. */
  title: string;
  /** The query that triggers this scenario from a chip. */
  sampleQuery: string;
  /** Lowercase keywords used by the matcher. */
  keywords: string[];
  blocks: AnswerBlock[];
  /** Ordered document ids; the marker [[1]] maps to citations[0]. */
  citations: string[];
  followUps: string[];
}

export interface ActivityItem {
  id: string;
  personId: string;
  query: string;
  /** ISO timestamp, computed relative to "now" at load. */
  timestamp: string;
  sourceTypes: SourceType[];
}
