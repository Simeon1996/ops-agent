import type { Source, SourceType } from "./types";
import { isoAgo, minutes, hours } from "../time";

// The seven connected knowledge sources. `lastSync` is computed relative to now
// so the Connections page always reads as freshly synced.
export const SOURCES: Source[] = [
  {
    id: "slack",
    type: "slack",
    name: "Slack",
    unit: "channels",
    brandColor: "#4a154b",
    status: "connected",
    lastSync: isoAgo(minutes(2)),
    docCount: 18432,
  },
  {
    id: "drive",
    type: "drive",
    name: "Google Drive",
    unit: "files",
    brandColor: "#1fa463",
    status: "connected",
    lastSync: isoAgo(minutes(6)),
    docCount: 9217,
  },
  {
    id: "notion",
    type: "notion",
    name: "Notion",
    unit: "pages",
    brandColor: "#111111",
    status: "connected",
    lastSync: isoAgo(minutes(1)),
    docCount: 3140,
  },
  {
    id: "confluence",
    type: "confluence",
    name: "Confluence",
    unit: "pages",
    brandColor: "#1868db",
    status: "connected",
    lastSync: isoAgo(minutes(11)),
    docCount: 2756,
  },
  {
    id: "jira",
    type: "jira",
    name: "Jira",
    unit: "issues",
    brandColor: "#0c66e4",
    status: "connected",
    lastSync: isoAgo(minutes(3)),
    docCount: 6481,
  },
  {
    id: "github",
    type: "github",
    name: "GitHub",
    unit: "repos",
    brandColor: "#1f2328",
    status: "connected",
    lastSync: isoAgo(minutes(4)),
    docCount: 247,
  },
  {
    id: "sop",
    type: "sop",
    name: "SOP Library",
    unit: "runbooks",
    brandColor: "#4f46e5",
    status: "connected",
    lastSync: isoAgo(hours(1)),
    docCount: 132,
  },
];

const SOURCES_BY_ID = new Map(SOURCES.map((s) => [s.id, s]));

export function getSource(id: SourceType): Source {
  const found = SOURCES_BY_ID.get(id);
  if (!found) throw new Error(`Unknown source: ${id}`);
  return found;
}

/** Display label for a source type (used where the full Source isn't loaded). */
export const SOURCE_LABEL: Record<SourceType, string> = {
  slack: "Slack",
  drive: "Google Drive",
  notion: "Notion",
  confluence: "Confluence",
  jira: "Jira",
  github: "GitHub",
  sop: "SOP Library",
};

export const SOURCE_BRAND: Record<SourceType, string> = {
  slack: "#4a154b",
  drive: "#1fa463",
  notion: "#111111",
  confluence: "#1868db",
  jira: "#0c66e4",
  github: "#1f2328",
  sop: "#4f46e5",
};
