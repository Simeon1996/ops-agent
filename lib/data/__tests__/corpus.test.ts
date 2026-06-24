import { describe, it, expect } from "vitest";
import { SOURCES, getSource } from "@/lib/data/sources";
import { PEOPLE, getPerson } from "@/lib/data/people";
import {
  DOCUMENTS,
  getDocument,
  getDocumentsBySource,
} from "@/lib/data/documents";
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

describe("documents corpus", () => {
  const peopleIds = new Set(PEOPLE.map((p) => p.id));

  it("has unique ids", () => {
    const ids = DOCUMENTS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("references only real authors and source types", () => {
    for (const d of DOCUMENTS) {
      expect(peopleIds.has(d.authorId)).toBe(true);
      expect(ALL_SOURCE_TYPES).toContain(d.sourceType);
      expect(d.title.length).toBeGreaterThan(0);
      expect(d.snippet.length).toBeGreaterThan(0);
      expect(d.url).toMatch(/^https?:\/\//);
    }
  });

  it("has at least three documents per source type", () => {
    for (const type of ALL_SOURCE_TYPES) {
      expect(getDocumentsBySource(type).length).toBeGreaterThanOrEqual(3);
    }
  });

  it("looks up documents by id", () => {
    const first = DOCUMENTS[0];
    expect(getDocument(first.id)).toEqual(first);
    expect(getDocument("does-not-exist")).toBeUndefined();
  });
});
