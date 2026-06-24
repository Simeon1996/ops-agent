"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { SourceIcon } from "@/components/SourceIcon";
import { Avatar } from "@/components/ui/Avatar";
import { SOURCE_LABEL } from "@/lib/data/sources";
import { cn } from "@/lib/utils";
import type { CitationView } from "@/lib/engine/stream";

export function SourceCard({ citation }: { citation: CitationView }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      id={`source-${citation.index}`}
      className="scroll-mt-20 rounded-xl border border-border bg-surface shadow-soft transition-colors hover:border-border-strong"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-2.5 p-3 text-left"
      >
        <span className="mt-0.5 flex items-center gap-1.5">
          <span className="font-mono text-[10px] font-semibold text-faint">
            {citation.index}
          </span>
          <SourceIcon type={citation.sourceType} size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
              {SOURCE_LABEL[citation.sourceType]}
            </span>
            {citation.badge && (
              <span className="rounded bg-subtle px-1 py-px font-mono text-[9.5px] text-muted">
                {citation.badge}
              </span>
            )}
          </span>
          <span className="mt-1 block text-[12.5px] font-medium leading-snug text-ink line-clamp-2">
            {citation.title}
          </span>
          {!open && (
            <span className="mt-1 block text-[11.5px] leading-relaxed text-muted line-clamp-2">
              {citation.snippet}
            </span>
          )}
        </span>
        <ChevronDown
          size={15}
          className={cn(
            "mt-0.5 shrink-0 text-faint transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="border-t border-border px-3 pb-3 pt-2.5">
          <p className="whitespace-pre-wrap text-[12px] leading-relaxed text-ink-soft">
            {citation.body}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Avatar personId={citation.authorId} size={18} />
              <span className="font-mono text-[10.5px] text-muted">
                {citation.author} · {citation.relative}
              </span>
            </span>
            <a
              href={citation.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[10.5px] text-accent-ink transition-colors hover:bg-accent-soft"
            >
              Open <ExternalLink size={11} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
