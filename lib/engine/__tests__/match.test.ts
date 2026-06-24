import { describe, it, expect } from "vitest";
import { matchScenario, buildFallback } from "@/lib/engine/match";
import { getDocument } from "@/lib/data/documents";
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

describe("matchScenario", () => {
  it("matches the PTO policy scenario confidently", () => {
    const m = matchScenario("what is our pto policy?");
    expect(m.scenario.id).toBe("pto");
    expect(m.confident).toBe(true);
  });

  it("matches the onboarding scenario", () => {
    const m = matchScenario("how do I set up my dev environment");
    expect(m.scenario.id).toBe("onboarding");
    expect(m.confident).toBe(true);
  });

  it("matches the platform sync summary", () => {
    const m = matchScenario("summarize the last platform sync");
    expect(m.scenario.id).toBe("platform-sync");
    expect(m.confident).toBe(true);
  });

  it("matches the Postgres decision history", () => {
    const m = matchScenario("why did we choose postgres over mongo");
    expect(m.scenario.id).toBe("postgres-decision");
    expect(m.confident).toBe(true);
  });

  it("is not confident on nonsense", () => {
    const m = matchScenario("asdfqwer zzzz nonsense");
    expect(m.confident).toBe(false);
  });
});

describe("buildFallback", () => {
  it("returns a cited answer assembled from enabled sources", () => {
    const s = buildFallback("postgres database decision", ALL);
    expect(s.citations.length).toBeGreaterThan(0);
    for (const id of s.citations) {
      expect(getDocument(id)).toBeDefined();
    }
  });

  it("only cites documents from enabled sources", () => {
    const s = buildFallback("postgres", ["slack"]);
    for (const id of s.citations) {
      expect(getDocument(id)!.sourceType).toBe("slack");
    }
  });

  it("handles the case where every source is disabled", () => {
    const s = buildFallback("anything", []);
    expect(s.citations).toHaveLength(0);
    expect(s.blocks.length).toBeGreaterThan(0);
  });
});
