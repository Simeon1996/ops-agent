"use client";

import { Plus } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { ConnectorCard } from "./ConnectorCard";

export function ConnectionsView() {
  const sources = useAppStore((s) => s.sources);
  const connected = sources.filter((s) => s.status !== "disabled");
  const totalDocs = connected.reduce((sum, s) => sum + s.docCount, 0);

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
            Connections
          </h1>
          <p className="mt-1.5 text-[13.5px] text-muted">
            <span className="font-medium text-ink-soft">
              {connected.length} of {sources.length} sources connected
            </span>
            <span className="mx-1.5 text-faint">·</span>
            <span className="font-mono text-[12.5px]">
              {totalDocs.toLocaleString("en-US")} documents indexed
            </span>
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-[13px] font-medium text-ink-soft shadow-soft transition-colors hover:border-border-strong"
        >
          <Plus size={15} /> Add source
        </button>
      </div>

      <p className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-accent-soft/40 px-3.5 py-2.5 text-[12.5px] text-ink-soft">
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent-ink">
          Tip
        </span>
        Toggle a source off to see how Helix answers change — disconnected sources
        are excluded from search and citations.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sources.map((source) => (
          <ConnectorCard key={source.id} source={source} />
        ))}
      </div>
    </div>
  );
}
