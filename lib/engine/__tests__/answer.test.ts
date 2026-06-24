import { describe, it, expect } from "vitest";
import { resolveAnswer } from "@/lib/engine/answer";
import type { SourceType } from "@/lib/data/types";

const ALL: SourceType[] = [
  "slack",
  "drive",
  "notion",
  "confluence",
  "jira",
  "github",
  "sop",
];

describe("resolveAnswer", () => {
  it("resolves the PTO scenario with markdown and at least two citations", () => {
    const r = resolveAnswer("what is our pto policy?", ALL);
    expect(r.scenarioId).toBe("pto");
    expect(r.category).toBe("Policy lookup");
    expect(r.markdown.length).toBeGreaterThan(0);
    expect(r.citations.length).toBeGreaterThanOrEqual(2);
    expect(r.followups.length).toBeGreaterThan(0);
  });

  it("excludes citations from disabled sources and renumbers contiguously", () => {
    const enabled = ALL.filter((s) => s !== "slack");
    const r = resolveAnswer("what is our pto policy?", enabled);
    expect(r.citations.some((c) => c.sourceType === "slack")).toBe(false);
    expect(r.citations.map((c) => c.index)).toEqual(
      r.citations.map((_, i) => i + 1),
    );
  });

  it("keeps every markdown citation marker within the citation range", () => {
    const r = resolveAnswer("why did we choose postgres over mongo", ALL);
    const markers = [...r.markdown.matchAll(/\[\[(\d+)\]\]/g)].map((m) =>
      Number(m[1]),
    );
    expect(markers.length).toBeGreaterThan(0);
    for (const m of markers) {
      expect(m).toBeGreaterThanOrEqual(1);
      expect(m).toBeLessThanOrEqual(r.citations.length);
    }
  });

  it("falls back to a corpus search for unmatched queries", () => {
    const r = resolveAnswer("what laptop refresh cycle do we have", ALL);
    expect(r.scenarioId).toBe("fallback");
    expect(r.citations.length).toBeGreaterThan(0);
  });

  it("provides citation views with author and relative time", () => {
    const r = resolveAnswer("what is our pto policy?", ALL);
    const c = r.citations[0];
    expect(c.author.length).toBeGreaterThan(0);
    expect(c.relative).toMatch(/ago|just now/);
    expect(c.url).toMatch(/^https?:\/\//);
  });
});
