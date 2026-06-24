import { describe, it, expect, beforeEach } from "vitest";
import { useAppStore } from "@/lib/store";
import { SOURCES } from "@/lib/data/sources";

describe("useAppStore", () => {
  beforeEach(() => {
    useAppStore.setState({
      sources: SOURCES.map((s) => ({ ...s })),
      conversations: [],
      activity: [],
      saved: [],
    });
  });

  it("starts with all seven sources enabled", () => {
    const state = useAppStore.getState();
    expect(state.sources.map((s) => s.id).sort()).toEqual(
      SOURCES.map((s) => s.id).sort(),
    );
    expect(state.enabledSourceTypes()).toHaveLength(7);
  });

  it("toggles a source off and back on", () => {
    useAppStore.getState().toggleSource("jira");
    expect(useAppStore.getState().sources.find((s) => s.id === "jira")!.status).toBe(
      "disabled",
    );
    expect(useAppStore.getState().enabledSourceTypes()).not.toContain("jira");

    useAppStore.getState().toggleSource("jira");
    expect(useAppStore.getState().sources.find((s) => s.id === "jira")!.status).toBe(
      "connected",
    );
    expect(useAppStore.getState().enabledSourceTypes()).toContain("jira");
  });

  it("ask() creates a conversation and logs an activity item", () => {
    const id = useAppStore.getState().ask("what is our pto policy");
    expect(typeof id).toBe("string");

    const convo = useAppStore.getState().getConversation(id);
    expect(convo).toBeDefined();
    expect(convo!.query).toMatch(/pto/i);
    expect(convo!.status).toBe("thinking");

    const activity = useAppStore.getState().activity;
    expect(activity).toHaveLength(1);
    expect(activity[0].query).toMatch(/pto/i);
    expect(activity[0].personId).toBe("maya");
  });

  it("accumulates tokens and finishes a conversation", () => {
    const id = useAppStore.getState().ask("hello");
    const s = useAppStore.getState();
    s.startThinking(id, ["slack"], "Search");
    s.appendToken(id, "Hel");
    s.appendToken(id, "lo");
    s.finish(id);

    const convo = useAppStore.getState().getConversation(id)!;
    expect(convo.answer).toBe("Hello");
    expect(convo.status).toBe("done");
  });

  it("saves and unsaves an answer", () => {
    const id = useAppStore.getState().ask("hello");
    expect(useAppStore.getState().isSaved(id)).toBe(false);
    useAppStore.getState().toggleSave(id);
    expect(useAppStore.getState().isSaved(id)).toBe(true);
    useAppStore.getState().toggleSave(id);
    expect(useAppStore.getState().isSaved(id)).toBe(false);
  });
});
