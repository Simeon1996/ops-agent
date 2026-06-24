import { matchScenario, buildFallback } from "./match";
import { getDocument } from "../data/documents";
import { getPerson } from "../data/people";
import { relativeTime } from "../time";
import type { AnswerBlock, Document, Scenario, SourceType } from "../data/types";
import type { CitationView } from "./stream";

export interface ResolvedAnswer {
  scenarioId: string;
  category: string;
  /** Source types to show in the "searching…" animation. */
  sources: SourceType[];
  /** The answer as a small markdown subset (headings, bullets, bold, code, [[n]]). */
  markdown: string;
  citations: CitationView[];
  followups: string[];
}

function rewriteMarkers(
  blocks: AnswerBlock[],
  remap: Map<number, number>,
): AnswerBlock[] {
  const rewrite = (text: string): string =>
    text
      .replace(/\[\[(\d+)\]\]/g, (_, d: string) => {
        const next = remap.get(Number(d));
        return next ? `[[${next}]]` : "";
      })
      // tidy any spacing left by a removed marker
      .replace(/ {2,}/g, " ")
      .replace(/\s+([.,;:])/g, "$1");

  return blocks.map((block) => {
    if (block.type === "bullets") {
      return { ...block, items: (block.items ?? []).map(rewrite) };
    }
    return { ...block, text: rewrite(block.text ?? "") };
  });
}

function serializeBlocks(blocks: AnswerBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      parts.push(`## ${block.text ?? ""}`);
    } else if (block.type === "bullets") {
      parts.push((block.items ?? []).map((item) => `- ${item}`).join("\n"));
    } else {
      parts.push(block.text ?? "");
    }
  }
  return parts.join("\n\n");
}

/**
 * Turn a query + the set of enabled sources into a fully resolved, display-ready
 * answer. Scripted scenarios and corpus fallbacks both run through the same
 * citation filtering + renumbering, so disabling a connector consistently
 * removes its citations and keeps the [[n]] markers contiguous.
 */
export function resolveAnswer(
  query: string,
  enabled: SourceType[],
): ResolvedAnswer {
  const enabledSet = new Set(enabled);
  const match = matchScenario(query);
  const scenario: Scenario = match.confident
    ? match.scenario
    : buildFallback(query, enabled);

  // Keep only citations whose document exists and whose source is enabled.
  const kept: { doc: Document; oldIndex: number }[] = [];
  scenario.citations.forEach((docId, i) => {
    const doc = getDocument(docId);
    if (doc && enabledSet.has(doc.sourceType)) {
      kept.push({ doc, oldIndex: i + 1 });
    }
  });

  const remap = new Map<number, number>();
  kept.forEach((k, idx) => remap.set(k.oldIndex, idx + 1));

  const citations: CitationView[] = kept.map((k, idx) => {
    const doc = k.doc;
    const person = getPerson(doc.authorId);
    return {
      index: idx + 1,
      documentId: doc.id,
      sourceType: doc.sourceType,
      kind: doc.kind,
      title: doc.title,
      snippet: doc.snippet,
      body: doc.body,
      author: person.name,
      authorId: person.id,
      timestamp: doc.timestamp,
      relative: relativeTime(doc.timestamp),
      url: doc.url,
      location: doc.location,
      badge: doc.badge,
    };
  });

  const markdown = serializeBlocks(rewriteMarkers(scenario.blocks, remap));

  const citedSources = [...new Set(citations.map((c) => c.sourceType))];
  const sources = citedSources.length > 0 ? citedSources : enabled.slice(0, 4);

  return {
    scenarioId: scenario.id,
    category: scenario.category,
    sources,
    markdown,
    citations,
    followups: scenario.followUps,
  };
}

// Exported for the route handler's streaming loop and for tests.
export { serializeBlocks };
