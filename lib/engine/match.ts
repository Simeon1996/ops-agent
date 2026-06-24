import { SCENARIOS } from "../data/scenarios";
import { DOCUMENTS } from "../data/documents";
import type { Document, Scenario, SourceType } from "../data/types";

export interface ScenarioMatch {
  scenario: Scenario;
  confident: boolean;
  score: number;
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Score each showcase scenario by how many of its keywords appear in the query.
 * Multi-word keywords are weighted more (they're stronger signals). The best
 * scenario is returned; `confident` is false when nothing meaningful matched,
 * which is the caller's cue to fall back to a corpus search.
 */
export function matchScenario(query: string): ScenarioMatch {
  // Pad so keywords are matched on whole-word/phrase boundaries — otherwise a
  // short keyword like "pto" would falsely match inside "laptop".
  const padded = ` ${normalize(query)} `;

  let best: Scenario = SCENARIOS[0];
  let bestScore = 0;

  for (const scenario of SCENARIOS) {
    let score = 0;
    for (const keyword of scenario.keywords) {
      if (padded.includes(` ${keyword} `)) {
        score += keyword.includes(" ") ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = scenario;
    }
  }

  return { scenario: best, confident: bestScore >= 1, score: bestScore };
}

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "for", "our", "we", "of", "to", "in", "on",
  "is", "are", "do", "does", "how", "what", "why", "where", "when", "who",
  "did", "was", "were", "i", "my", "me", "with", "about", "this", "that",
  "can", "you", "your", "it", "its", "be", "have", "has",
]);

function tokenize(query: string): string[] {
  return normalize(query)
    .split(" ")
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

function scoreDocument(doc: Document, tokens: string[]): number {
  const haystack = `${doc.title} ${doc.snippet} ${doc.body} ${doc.location ?? ""}`.toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (haystack.includes(token)) score += 1;
  }
  return score;
}

/**
 * Assemble a believable "here's what I found" answer from the corpus for queries
 * that didn't match a scripted scenario. Only documents from `enabled` sources
 * are considered, so toggling a connector visibly changes the citations.
 */
export function buildFallback(
  query: string,
  enabled: SourceType[],
): Scenario {
  const enabledSet = new Set(enabled);
  const pool = DOCUMENTS.filter((d) => enabledSet.has(d.sourceType));
  const tokens = tokenize(query);

  const ranked = pool
    .map((doc) => ({ doc, score: scoreDocument(doc, tokens) }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // tie-break: most recent first
      return new Date(b.doc.timestamp).getTime() - new Date(a.doc.timestamp).getTime();
    });

  // Prefer documents that actually matched; otherwise show the freshest few so
  // the demo never returns an empty answer when sources are connected.
  const matched = ranked.filter((r) => r.score > 0);
  const chosen = (matched.length > 0 ? matched : ranked).slice(0, 4).map((r) => r.doc);

  if (chosen.length === 0) {
    return {
      id: "fallback",
      category: "Search",
      title: query,
      sampleQuery: query,
      keywords: [],
      citations: [],
      followUps: SCENARIOS.map((s) => s.sampleQuery).slice(0, 3),
      blocks: [
        {
          type: "paragraph",
          text: "All of your sources are currently disabled, so there's nothing to search. Re-enable a connection on the Connections page and ask again.",
        },
      ],
    };
  }

  return {
    id: "fallback",
    category: "Search",
    title: query,
    sampleQuery: query,
    keywords: [],
    citations: chosen.map((d) => d.id),
    followUps: SCENARIOS.map((s) => s.sampleQuery).slice(0, 3),
    blocks: [
      {
        type: "paragraph",
        text: `I searched across your connected sources for “${query.trim()}”. Here are the most relevant results I found:`,
      },
      {
        type: "bullets",
        items: chosen.map(
          (doc, i) => `**${doc.title}** — ${doc.snippet}[[${i + 1}]]`,
        ),
      },
      {
        type: "paragraph",
        text: "Open any source on the right to see the full context, or try one of the suggested questions below.",
      },
    ],
  };
}
