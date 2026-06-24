"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SCENARIOS, scenarioSourceTypes } from "@/lib/data/scenarios";
import { SourceIcon } from "@/components/SourceIcon";
import { useAppStore } from "@/lib/store";

const CATEGORY_ACCENT: Record<string, string> = {
  Onboarding: "#0d9488",
  "Policy lookup": "#d97706",
  "Meeting summary": "#2563eb",
  "Decision history": "#7c3aed",
};

export function ScenarioChips() {
  const router = useRouter();
  const ask = useAppStore((s) => s.ask);

  const run = (query: string) => {
    const id = ask(query);
    router.push(`/c/${id}`);
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2 px-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Try one of these
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SCENARIOS.map((scenario) => {
          const sources = scenarioSourceTypes(scenario);
          const accent = CATEGORY_ACCENT[scenario.category] ?? "#4f46e5";
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => run(scenario.sampleQuery)}
              className="group relative flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 text-left shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[10.5px] font-medium uppercase tracking-[0.1em]"
                  style={{ color: accent }}
                >
                  {scenario.category}
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-faint transition-colors group-hover:text-ink"
                />
              </div>
              <p className="text-[14px] font-medium leading-snug text-ink">
                {scenario.sampleQuery}
              </p>
              <div className="mt-auto flex items-center gap-1.5">
                {sources.map((type) => (
                  <SourceIcon key={type} type={type} size={16} />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
