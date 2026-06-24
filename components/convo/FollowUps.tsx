"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useAppStore } from "@/lib/store";

export function FollowUps({ items }: { items: string[] }) {
  const router = useRouter();
  const ask = useAppStore((s) => s.ask);

  if (items.length === 0) return null;

  return (
    <div>
      <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        Keep exploring
      </p>
      <div className="flex flex-col gap-1.5">
        {items.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => router.push(`/c/${ask(q)}`)}
            className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-[13.5px] text-ink-soft shadow-soft transition-all hover:border-border-strong hover:text-ink"
          >
            {q}
            <ArrowRight
              size={15}
              className="shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
