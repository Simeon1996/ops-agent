"use client";

import { RefreshCw } from "lucide-react";
import { SourceIcon } from "@/components/SourceIcon";
import { useAppStore } from "@/lib/store";
import { relativeTime } from "@/lib/time";
import { cn } from "@/lib/utils";
import type { Source, SourceType } from "@/lib/data/types";

const BLURB: Record<SourceType, string> = {
  slack: "Channels, threads, and DMs your team has access to.",
  drive: "Docs, sheets, and slides across shared drives.",
  notion: "Wikis, handbooks, and project pages.",
  confluence: "Spaces, policies, and engineering docs.",
  jira: "Issues, epics, and project history.",
  github: "READMEs, pull requests, and discussions.",
  sop: "Runbooks and standard operating procedures.",
};

function Switch({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        on ? "bg-accent" : "bg-border-strong",
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform",
          on ? "translate-x-4" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

function compactCount(n: number): string {
  return n.toLocaleString("en-US");
}

export function ConnectorCard({ source }: { source: Source }) {
  const toggleSource = useAppStore((s) => s.toggleSource);
  const disabled = source.status === "disabled";

  return (
    <div
      className={cn(
        "rounded-2xl border bg-surface p-4 shadow-soft transition-all",
        disabled ? "border-border opacity-65" : "border-border hover:border-border-strong hover:shadow-card",
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <SourceIcon type={source.type} size={38} />
          <div>
            <p className="text-[14px] font-semibold text-ink">{source.name}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px]">
              {disabled ? (
                <span className="text-muted">Disconnected</span>
              ) : (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span className="text-success">Connected</span>
                </>
              )}
            </p>
          </div>
        </div>
        <Switch on={!disabled} onClick={() => toggleSource(source.type)} />
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{BLURB[source.type]}</p>

      <div className="mt-3.5 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-faint">
        <span>
          {compactCount(source.docCount)} {source.unit}
        </span>
        <span
          suppressHydrationWarning
          className="flex items-center gap-1"
        >
          {!disabled && <RefreshCw size={10} />}
          {disabled ? "paused" : `synced ${relativeTime(source.lastSync)}`}
        </span>
      </div>
    </div>
  );
}
