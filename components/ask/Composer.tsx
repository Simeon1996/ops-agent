"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Composer({ autoFocus = true }: { autoFocus?: boolean }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const ask = useAppStore((s) => s.ask);
  const enabledCount = useAppStore((s) =>
    s.sources.filter((src) => src.status !== "disabled").length,
  );
  const ref = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const query = value.trim();
    if (!query) return;
    const id = ask(query);
    router.push(`/c/${id}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border bg-surface shadow-card transition-all duration-150",
        focused ? "border-accent/40 ring-4 ring-accent/10" : "border-border-strong",
      )}
    >
      <div className="flex items-start gap-3 px-4 pt-3.5">
        <Sparkles size={18} className="mt-0.5 shrink-0 text-accent" />
        <textarea
          ref={ref}
          autoFocus={autoFocus}
          rows={1}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            const el = e.target as HTMLTextAreaElement;
            el.style.height = "auto";
            el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
          }}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Ask anything about Northwind…"
          className="max-h-40 flex-1 resize-none bg-transparent py-0.5 text-[15px] leading-relaxed text-ink outline-none placeholder:text-faint"
        />
      </div>
      <div className="flex items-center justify-between px-4 pb-3 pt-2">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-faint">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Searching {enabledCount} sources
        </span>
        <div className="flex items-center gap-2.5">
          <kbd className="hidden font-mono text-[11px] text-faint sm:inline">
            ↵ to ask
          </kbd>
          <button
            type="button"
            onClick={submit}
            disabled={!value.trim()}
            aria-label="Ask Helix"
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all",
              value.trim()
                ? "bg-ink text-white hover:bg-ink/90"
                : "bg-subtle text-faint",
            )}
          >
            <ArrowUp size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  );
}
