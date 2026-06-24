import { describe, it, expect } from "vitest";
import { SOURCES, getSource } from "@/lib/data/sources";
import { PEOPLE, getPerson } from "@/lib/data/people";
import type { SourceType } from "@/lib/data/types";

const ALL_SOURCE_TYPES: SourceType[] = [
  "slack",
  "drive",
  "notion",
  "confluence",
  "jira",
  "github",
  "sop",
];

describe("sources corpus", () => {
  it("has exactly the seven known sources", () => {
    expect(SOURCES).toHaveLength(7);
    const ids = SOURCES.map((s) => s.id).sort();
    expect(ids).toEqual([...ALL_SOURCE_TYPES].sort());
  });

  it("gives every source a positive document count and a brand color", () => {
    for (const s of SOURCES) {
      expect(s.docCount).toBeGreaterThan(0);
      expect(s.brandColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(s.status).toBe("connected");
    }
  });

  it("looks sources up by id", () => {
    expect(getSource("github").name).toMatch(/github/i);
  });
});

describe("people corpus", () => {
  it("includes Maya Chen as the current user", () => {
    const maya = getPerson("maya");
    expect(maya.name).toBe("Maya Chen");
    expect(maya.role).toMatch(/engineer/i);
    expect(maya.initials).toBe("MC");
  });

  it("gives every person initials and a color", () => {
    expect(PEOPLE.length).toBeGreaterThanOrEqual(8);
    for (const p of PEOPLE) {
      expect(p.initials).toMatch(/^[A-Z]{1,2}$/);
      expect(p.color).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });
});
