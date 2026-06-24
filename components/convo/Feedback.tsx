"use client";

import { useState } from "react";
import { ThumbsUp, ThumbsDown, Bookmark, Copy, Check } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Feedback({
  conversationId,
  answerText,
}: {
  conversationId: string;
  answerText: string;
}) {
  const feedback = useAppStore(
    (s) => s.conversations.find((c) => c.id === conversationId)?.feedback,
  );
  const setFeedback = useAppStore((s) => s.setFeedback);
  const toggleSave = useAppStore((s) => s.toggleSave);
  const saved = useAppStore((s) => s.saved.some((x) => x.conversationId === conversationId));
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(answerText.replace(/\[\[\d+\]\]/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const pill =
    "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-[12px] font-medium text-muted transition-colors hover:border-border-strong hover:text-ink";

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-[12px] text-faint">Was this helpful?</span>
      <button
        type="button"
        aria-label="Helpful"
        onClick={() => setFeedback(conversationId, "up")}
        className={cn(pill, "w-8 justify-center px-0", feedback === "up" && "border-success/40 bg-success-soft text-success")}
      >
        <ThumbsUp size={14} />
      </button>
      <button
        type="button"
        aria-label="Not helpful"
        onClick={() => setFeedback(conversationId, "down")}
        className={cn(pill, "w-8 justify-center px-0", feedback === "down" && "border-warn/40 bg-warn/10 text-warn")}
      >
        <ThumbsDown size={14} />
      </button>

      <span className="mx-1 h-4 w-px bg-border" />

      <button
        type="button"
        onClick={() => toggleSave(conversationId)}
        className={cn(pill, saved && "border-accent/40 bg-accent-soft text-accent-ink")}
      >
        <Bookmark size={14} className={cn(saved && "fill-current")} />
        {saved ? "Saved" : "Save"}
      </button>
      <button type="button" onClick={copy} className={pill}>
        {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
