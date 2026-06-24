import { create } from "zustand";
import { SOURCES } from "./data/sources";
import { CURRENT_USER } from "./data/people";
import { SEED_ACTIVITY } from "./data/activity";
import { uid } from "./utils";
import type { ActivityItem, Source, SourceType } from "./data/types";
import type { CitationView } from "./engine/stream";

export type ConvoStatus = "thinking" | "streaming" | "done";

export interface Conversation {
  id: string;
  query: string;
  category?: string;
  /** Sources shown lighting up during the thinking phase. */
  sources: SourceType[];
  /** Accumulated answer markdown. */
  answer: string;
  citations: CitationView[];
  followups: string[];
  status: ConvoStatus;
  feedback?: "up" | "down";
  createdAt: string;
}

export interface SavedAnswer {
  conversationId: string;
  query: string;
  savedAt: string;
}

interface AppState {
  sources: Source[];
  conversations: Conversation[];
  activity: ActivityItem[];
  saved: SavedAnswer[];

  /** ⌘K command palette visibility. */
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;

  enabledSourceTypes: () => SourceType[];
  toggleSource: (type: SourceType) => void;

  /** Create a conversation in the "thinking" state and log activity. Returns its id. */
  ask: (query: string) => string;
  getConversation: (id: string) => Conversation | undefined;

  startThinking: (id: string, sources: SourceType[], category: string) => void;
  appendToken: (id: string, value: string) => void;
  setCitations: (id: string, citations: CitationView[]) => void;
  setFollowups: (id: string, items: string[]) => void;
  finish: (id: string) => void;

  setFeedback: (id: string, feedback: "up" | "down") => void;
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

function patchConversation(
  conversations: Conversation[],
  id: string,
  patch: (c: Conversation) => Conversation,
): Conversation[] {
  return conversations.map((c) => (c.id === id ? patch(c) : c));
}

export const useAppStore = create<AppState>((set, get) => ({
  sources: SOURCES.map((s) => ({ ...s })),
  conversations: [],
  activity: [...SEED_ACTIVITY],
  saved: [],

  commandOpen: false,
  setCommandOpen: (open) => set({ commandOpen: open }),

  enabledSourceTypes: () =>
    get()
      .sources.filter((s) => s.status !== "disabled")
      .map((s) => s.type),

  toggleSource: (type) =>
    set((state) => ({
      sources: state.sources.map((s) =>
        s.type === type
          ? { ...s, status: s.status === "disabled" ? "connected" : "disabled" }
          : s,
      ),
    })),

  ask: (query) => {
    const id = uid("c");
    const now = new Date().toISOString();
    const conversation: Conversation = {
      id,
      query: query.trim(),
      sources: [],
      answer: "",
      citations: [],
      followups: [],
      status: "thinking",
      createdAt: now,
    };
    const activityItem: ActivityItem = {
      id,
      personId: CURRENT_USER.id,
      query: query.trim(),
      timestamp: now,
      sourceTypes: [],
    };
    set((state) => ({
      conversations: [conversation, ...state.conversations],
      activity: [activityItem, ...state.activity],
    }));
    return id;
  },

  getConversation: (id) => get().conversations.find((c) => c.id === id),

  startThinking: (id, sources, category) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        sources,
        category,
        status: "thinking",
      })),
    })),

  appendToken: (id, value) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        answer: c.answer + value,
        status: "streaming",
      })),
    })),

  setCitations: (id, citations) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        citations,
      })),
      activity: state.activity.map((a) =>
        a.id === id
          ? { ...a, sourceTypes: [...new Set(citations.map((x) => x.sourceType))] }
          : a,
      ),
    })),

  setFollowups: (id, items) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        followups: items,
      })),
    })),

  finish: (id) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        status: "done",
      })),
    })),

  setFeedback: (id, feedback) =>
    set((state) => ({
      conversations: patchConversation(state.conversations, id, (c) => ({
        ...c,
        feedback,
      })),
    })),

  toggleSave: (id) =>
    set((state) => {
      const exists = state.saved.some((s) => s.conversationId === id);
      if (exists) {
        return { saved: state.saved.filter((s) => s.conversationId !== id) };
      }
      const convo = state.conversations.find((c) => c.id === id);
      return {
        saved: [
          {
            conversationId: id,
            query: convo?.query ?? "",
            savedAt: new Date().toISOString(),
          },
          ...state.saved,
        ],
      };
    }),

  isSaved: (id) => get().saved.some((s) => s.conversationId === id),
}));
