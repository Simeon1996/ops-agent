"use client";

import { useRouter } from "next/navigation";
import { Bookmark, Activity as ActivityIcon } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { relativeTime } from "@/lib/time";
import { ActivityFeed } from "./ActivityFeed";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 px-1">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        {children}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function ActivityView() {
  const router = useRouter();
  const activity = useAppStore((s) => s.activity);
  const saved = useAppStore((s) => s.saved);

  const sorted = [...activity].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <div className="flex items-center gap-2.5">
        <ActivityIcon size={20} className="text-accent" />
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
          Activity
        </h1>
      </div>
      <p className="mt-1.5 text-[13.5px] text-muted">
        Questions asked across Northwind, and the answers you&apos;ve saved.
      </p>

      <div className="mt-7">
        <SectionHeading>Recent across Northwind</SectionHeading>
        <ActivityFeed items={sorted} />
      </div>

      <div className="mt-8">
        <SectionHeading>Saved answers</SectionHeading>
        {saved.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface px-5 py-8 text-center">
            <Bookmark size={20} className="mx-auto text-faint" />
            <p className="mt-2 text-[13px] font-medium text-ink-soft">
              Nothing saved yet
            </p>
            <p className="mt-1 text-[12.5px] text-muted">
              Hit <span className="font-medium">Save</span> on any answer to keep it
              here for later.
            </p>
          </div>
        ) : (
          <ul className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
            {saved.map((item) => (
              <li key={item.conversationId} className="border-b border-border last:border-0">
                <button
                  type="button"
                  onClick={() => router.push(`/c/${item.conversationId}`)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-subtle"
                >
                  <Bookmark size={15} className="shrink-0 fill-accent text-accent" />
                  <span className="flex-1 truncate text-[13.5px] text-ink">
                    {item.query}
                  </span>
                  <span
                    suppressHydrationWarning
                    className="shrink-0 font-mono text-[11px] text-faint"
                  >
                    saved {relativeTime(item.savedAt)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
