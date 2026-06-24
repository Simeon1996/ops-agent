"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MessagesSquare, Boxes, Activity as ActivityIcon, Plus } from "lucide-react";
import { HelixLogo } from "@/components/HelixLogo";
import { SourceIcon } from "@/components/SourceIcon";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Ask", icon: MessagesSquare },
  { href: "/connections", label: "Connections", icon: Boxes },
  { href: "/activity", label: "Activity", icon: ActivityIcon },
] as const;

function compactCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const sources = useAppStore((s) => s.sources);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" || pathname.startsWith("/c/") : pathname.startsWith(href);

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-14 items-center px-5">
        <Link href="/" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
          <HelixLogo />
        </Link>
      </div>

      <div className="px-3 pt-2">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl bg-ink px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-ink/90"
        >
          <Plus size={15} strokeWidth={2.4} />
          New question
        </Link>
      </div>

      <nav className="px-3 pt-4">
        <ul className="space-y-0.5">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "bg-accent-soft text-accent-ink"
                      : "text-ink-soft hover:bg-subtle hover:text-ink",
                  )}
                >
                  <Icon size={16} strokeWidth={2} className={active ? "text-accent" : "text-faint"} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-6 flex items-center justify-between px-5 pb-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
          Sources
        </span>
        <span className="font-mono text-[10px] text-faint">
          {sources.filter((s) => s.status !== "disabled").length}/7
        </span>
      </div>

      <div className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          {sources.map((source) => {
            const disabled = source.status === "disabled";
            return (
              <li key={source.id}>
                <button
                  type="button"
                  onClick={() => router.push("/connections")}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-subtle",
                    disabled && "opacity-45",
                  )}
                >
                  <SourceIcon type={source.type} size={20} />
                  <span className="flex-1 truncate text-[12.5px] font-medium text-ink-soft">
                    {source.name}
                  </span>
                  {disabled ? (
                    <span className="font-mono text-[10px] text-faint">off</span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] text-faint opacity-0 transition-opacity group-hover:opacity-100">
                        {compactCount(source.docCount)}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_0_3px_rgba(22,163,74,0.12)]" />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-border px-5 py-3">
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          <span>All sources synced</span>
        </div>
      </div>
    </aside>
  );
}
