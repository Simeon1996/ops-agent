"use client";

import { Search, ChevronsUpDown, Bell, Check } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { useAppStore } from "@/lib/store";
import { CURRENT_USER } from "@/lib/data/people";

export function TopBar() {
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-canvas/80 px-5 backdrop-blur-md">
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:bg-subtle"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded bg-ink text-[10px] font-bold text-white">
          N
        </span>
        Northwind
        <ChevronsUpDown size={13} className="text-faint" />
      </button>

      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="group flex h-9 w-full max-w-md items-center gap-2.5 rounded-xl border border-border bg-surface px-3 text-muted shadow-soft transition-colors hover:border-border-strong"
        >
          <Search size={15} className="text-faint" />
          <span className="text-[13px]">Search Helix or ask a question…</span>
          <kbd className="ml-auto flex items-center gap-0.5 rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ⌘K
          </kbd>
        </button>
      </div>

      <button
        type="button"
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-subtle hover:text-ink"
        aria-label="Notifications"
      >
        <Bell size={16} />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-canvas" />
      </button>

      <button
        type="button"
        className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-subtle"
      >
        <Avatar personId={CURRENT_USER.id} size={28} />
        <span className="hidden flex-col items-start leading-none sm:flex">
          <span className="text-[12.5px] font-medium text-ink">{CURRENT_USER.name}</span>
          <span className="mt-0.5 flex items-center gap-1 text-[10.5px] text-muted">
            <Check size={9} className="text-success" strokeWidth={3} />
            {CURRENT_USER.role}
          </span>
        </span>
      </button>
    </header>
  );
}
