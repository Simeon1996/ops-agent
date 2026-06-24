"use client";

import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { SourceIcon } from "@/components/SourceIcon";
import { useAppStore } from "@/lib/store";
import { getPerson, CURRENT_USER } from "@/lib/data/people";
import { relativeTime } from "@/lib/time";
import type { ActivityItem } from "@/lib/data/types";

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  const router = useRouter();
  const ask = useAppStore((s) => s.ask);

  return (
    <ul className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
      {items.map((item) => {
        const person = getPerson(item.personId);
        const isYou = item.personId === CURRENT_USER.id;
        return (
          <li key={item.id} className="border-b border-border last:border-0">
            <button
              type="button"
              onClick={() => router.push(`/c/${ask(item.query)}`)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-subtle"
            >
              <Avatar personId={item.personId} size={30} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] text-ink">{item.query}</p>
                <p className="truncate text-[11.5px] text-muted">
                  {isYou ? "You" : person.name} · {person.role}
                </p>
              </div>
              <div className="hidden shrink-0 items-center gap-1 sm:flex">
                {item.sourceTypes.slice(0, 5).map((t) => (
                  <SourceIcon key={t} type={t} size={16} />
                ))}
              </div>
              <span
                suppressHydrationWarning
                className="w-24 shrink-0 text-right font-mono text-[11px] text-faint"
              >
                {relativeTime(item.timestamp)}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
