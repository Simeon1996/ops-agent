"use client";

import { Library } from "lucide-react";
import { SourceCard } from "./SourceCard";
import type { CitationView } from "@/lib/engine/stream";

export function SourcesRail({
  citations,
  loading,
}: {
  citations: CitationView[];
  loading: boolean;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Library size={14} className="text-faint" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Sources
        </span>
        {!loading && (
          <span className="font-mono text-[11px] text-faint">{citations.length}</span>
        )}
      </div>

      {loading ? (
        <div className="space-y-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-3 shadow-soft">
              <div className="flex items-center gap-2">
                <div className="shimmer h-5 w-5 rounded-md" />
                <div className="shimmer h-2.5 w-16 rounded" />
              </div>
              <div className="shimmer mt-2.5 h-2.5 w-full rounded" />
              <div className="shimmer mt-1.5 h-2.5 w-4/5 rounded" />
            </div>
          ))}
        </div>
      ) : citations.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-3 py-4 text-[12px] text-muted">
          No sources cited — try re-enabling a connection on the Connections page.
        </p>
      ) : (
        <div className="space-y-2.5">
          {citations.map((c) => (
            <SourceCard key={c.documentId} citation={c} />
          ))}
        </div>
      )}
    </div>
  );
}
