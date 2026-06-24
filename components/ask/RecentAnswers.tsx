"use client";

import { useRouter } from "next/navigation";
import { Clock, TrendingUp } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { SEED_ACTIVITY } from "@/lib/data/activity";
import { Avatar } from "@/components/ui/Avatar";
import { SourceIcon } from "@/components/SourceIcon";
import { relativeTime } from "@/lib/time";
import { getPerson } from "@/lib/data/people";

export function RecentAnswers() {
  const router = useRouter();
  const conversations = useAppStore((s) => s.conversations);
  const ask = useAppStore((s) => s.ask);

  const hasHistory = conversations.length > 0;

  const SectionLabel = ({
    icon: Icon,
    children,
  }: {
    icon: typeof Clock;
    children: React.ReactNode;
  }) => (
    <div className="mb-3 flex items-center gap-2 px-1">
      <Icon size={13} className="text-faint" />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        {children}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );

  if (hasHistory) {
    return (
      <div>
        <SectionLabel icon={Clock}>Your recent questions</SectionLabel>
        <ul className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
          {conversations.slice(0, 5).map((c) => (
            <li key={c.id} className="border-b border-border last:border-0">
              <button
                type="button"
                onClick={() => router.push(`/c/${c.id}`)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-subtle"
              >
                <span className="flex-1 truncate text-[13.5px] text-ink">{c.query}</span>
                <span
                  suppressHydrationWarning
                  className="shrink-0 font-mono text-[11px] text-faint"
                >
                  {c.status === "done" ? relativeTime(c.createdAt) : "answering…"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Empty state: make the workspace feel lived-in with teammates' questions.
  return (
    <div>
      <SectionLabel icon={TrendingUp}>What your team is asking</SectionLabel>
      <ul className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
        {SEED_ACTIVITY.slice(0, 4).map((item) => {
          const person = getPerson(item.personId);
          return (
            <li key={item.id} className="border-b border-border last:border-0">
              <button
                type="button"
                onClick={() => router.push(`/c/${ask(item.query)}`)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-subtle"
              >
                <Avatar personId={item.personId} size={26} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] text-ink">{item.query}</p>
                  <p className="truncate text-[11.5px] text-muted">
                    {person.name.split(" ")[0]} · {person.role}
                  </p>
                </div>
                <div className="hidden shrink-0 items-center gap-1 sm:flex">
                  {item.sourceTypes.slice(0, 4).map((t) => (
                    <SourceIcon key={t} type={t} size={15} />
                  ))}
                </div>
                <span
                  suppressHydrationWarning
                  className="shrink-0 font-mono text-[11px] text-faint"
                >
                  {relativeTime(item.timestamp)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
