"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { parseAskStream } from "@/lib/engine/stream";

// Survives React strict-mode's double effect invocation so we never fire two
// requests for the same conversation.
const requested = new Set<string>();

/**
 * On mount for a fresh conversation, POST the query to /api/ask and stream the
 * answer into the store. No-ops for conversations that are already answered or
 * unknown (e.g. after a hard reload, where session state is gone).
 */
export function useAsk(id: string): void {
  useEffect(() => {
    if (!id || requested.has(id)) return;

    const convo = useAppStore.getState().getConversation(id);
    if (!convo || convo.status === "done" || convo.answer.length > 0) return;

    requested.add(id);
    const enabledSources = useAppStore.getState().enabledSourceTypes();

    (async () => {
      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: convo.query, enabledSources }),
        });
        await parseAskStream(res, (event) => {
          const store = useAppStore.getState();
          switch (event.type) {
            case "thinking":
              store.startThinking(id, event.sources, event.category);
              break;
            case "token":
              store.appendToken(id, event.value);
              break;
            case "citations":
              store.setCitations(id, event.citations);
              break;
            case "followups":
              store.setFollowups(id, event.items);
              break;
            case "done":
              store.finish(id);
              break;
          }
        });
      } catch {
        useAppStore.getState().finish(id);
      }
    })();
  }, [id]);
}
