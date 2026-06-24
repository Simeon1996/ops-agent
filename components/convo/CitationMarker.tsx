"use client";

import { useState } from "react";
import { SourceIcon } from "@/components/SourceIcon";
import { SOURCE_LABEL } from "@/lib/data/sources";
import { cn } from "@/lib/utils";
import type { CitationView } from "@/lib/engine/stream";

/**
 * Inline numbered citation. Hovering reveals a preview of the source; clicking
 * jumps to the matching card in the Sources rail.
 */
export function CitationMarker({
  index,
  citation,
}: {
  index: number;
  citation?: CitationView;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <a
        href={`#source-${index}`}
        data-testid="citation-marker"
        data-citation-index={index}
        className={cn(
          "mx-px inline-flex h-[15px] min-w-[15px] -translate-y-0.5 items-center justify-center rounded-[5px] bg-accent-soft px-1 align-baseline font-mono text-[10px] font-semibold leading-none text-accent-ink no-underline transition-colors",
          "hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        )}
      >
        {index}
      </a>

      {open && citation && (
        <span className="absolute bottom-[calc(100%+8px)] left-1/2 z-50 w-64 -translate-x-1/2 cursor-default rounded-xl border border-border bg-surface p-3 text-left shadow-pop">
          <span className="flex items-center gap-2">
            <SourceIcon type={citation.sourceType} size={18} />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
              {SOURCE_LABEL[citation.sourceType]}
            </span>
          </span>
          <span className="mt-1.5 block text-[12.5px] font-medium leading-snug text-ink">
            {citation.title}
          </span>
          <span className="mt-1 block text-[11.5px] leading-relaxed text-muted line-clamp-3">
            {citation.snippet}
          </span>
          <span className="mt-2 block font-mono text-[10px] text-faint">
            {citation.author} · {citation.relative}
          </span>
        </span>
      )}
    </span>
  );
}
