"use client";

import { useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  MessagesSquare,
  Boxes,
  Activity as ActivityIcon,
  CornerDownLeft,
  Clock,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { SCENARIOS } from "@/lib/data/scenarios";
import { SourceIcon } from "@/components/SourceIcon";

const NAV = [
  { href: "/", label: "Ask", icon: MessagesSquare },
  { href: "/connections", label: "Connections", icon: Boxes },
  { href: "/activity", label: "Activity", icon: ActivityIcon },
];

const itemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink-soft data-[selected=true]:bg-subtle data-[selected=true]:text-ink";

export function CommandPalette() {
  const open = useAppStore((s) => s.commandOpen);
  const setOpen = useAppStore((s) => s.setCommandOpen);
  const ask = useAppStore((s) => s.ask);
  const sources = useAppStore((s) => s.sources);
  const conversations = useAppStore((s) => s.conversations);
  const router = useRouter();
  const [search, setSearch] = useState("");

  const act = (fn: () => void) => {
    setOpen(false);
    setSearch("");
    fn();
  };
  const runQuery = (q: string) => act(() => router.push(`/c/${ask(q)}`));
  const goTo = (href: string) => act(() => router.push(href));

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      shouldFilter
      overlayClassName="fixed inset-0 z-[60] bg-ink/25 backdrop-blur-[2px]"
      contentClassName="fixed left-1/2 top-[14vh] z-[61] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2"
      className="overflow-hidden rounded-2xl border border-border bg-surface shadow-pop"
    >
      <div className="flex items-center gap-2.5 border-b border-border px-4">
        <Sparkles size={16} className="text-accent" />
        <Command.Input
          value={search}
          onValueChange={setSearch}
          placeholder="Search Helix or ask a question…"
          className="h-12 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-faint"
        />
        <kbd className="rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
          ESC
        </kbd>
      </div>

      <Command.List className="scrollbar-thin max-h-[min(60vh,420px)] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-8 text-center text-[13px] text-muted">
          No matches — press Enter to ask Helix anyway.
        </Command.Empty>

        {search.trim() && (
          <Command.Group className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint">
            <Command.Item
              forceMount
              value={`ask helix ${search}`}
              onSelect={() => runQuery(search.trim())}
              className={itemClass}
            >
              <Sparkles size={15} className="text-accent" />
              <span className="flex-1 truncate">
                Ask Helix:{" "}
                <span className="font-medium text-ink">“{search.trim()}”</span>
              </span>
              <CornerDownLeft size={13} className="text-faint" />
            </Command.Item>
          </Command.Group>
        )}

        <Command.Group
          heading="Suggested questions"
          className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
        >
          {SCENARIOS.map((s) => (
            <Command.Item
              key={s.id}
              value={`${s.sampleQuery} ${s.category}`}
              onSelect={() => runQuery(s.sampleQuery)}
              className={itemClass}
            >
              <MessagesSquare size={15} className="text-faint" />
              <span className="flex-1 truncate">{s.sampleQuery}</span>
              <span className="font-mono text-[10px] text-faint">{s.category}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group
          heading="Go to"
          className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
        >
          {NAV.map(({ href, label, icon: Icon }) => (
            <Command.Item
              key={href}
              value={`go ${label}`}
              onSelect={() => goTo(href)}
              className={itemClass}
            >
              <Icon size={15} className="text-faint" />
              {label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group
          heading="Sources"
          className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
        >
          {sources.map((src) => (
            <Command.Item
              key={src.id}
              value={`source ${src.name}`}
              onSelect={() => goTo("/connections")}
              className={itemClass}
            >
              <SourceIcon type={src.type} size={18} />
              <span className="flex-1">{src.name}</span>
              <span className="font-mono text-[10px] text-faint">
                {src.status === "disabled" ? "disabled" : "connected"}
              </span>
            </Command.Item>
          ))}
        </Command.Group>

        {conversations.length > 0 && (
          <Command.Group
            heading="Recent"
            className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-faint"
          >
            {conversations.slice(0, 5).map((c) => (
              <Command.Item
                key={c.id}
                value={`recent ${c.query}`}
                onSelect={() => goTo(`/c/${c.id}`)}
                className={itemClass}
              >
                <Clock size={15} className="text-faint" />
                <span className="flex-1 truncate">{c.query}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}
      </Command.List>
    </Command.Dialog>
  );
}
