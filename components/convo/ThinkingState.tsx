"use client";

import { motion } from "motion/react";
import { SourceIcon } from "@/components/SourceIcon";
import { SOURCE_LABEL } from "@/lib/data/sources";
import type { SourceType } from "@/lib/data/types";

export function ThinkingState({ sources }: { sources: SourceType[] }) {
  const list = sources.length > 0 ? sources : (["slack", "drive", "notion", "confluence"] as SourceType[]);

  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-[13.5px] font-medium text-ink-soft">
          Searching across your sources
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {list.map((type, i) => (
          <motion.span
            key={type}
            initial={{ opacity: 0.35, y: 2 }}
            animate={{ opacity: [0.35, 1, 0.55] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface py-1 pl-1 pr-2.5 shadow-soft"
          >
            <SourceIcon type={type} size={18} />
            <span className="text-[12px] font-medium text-ink-soft">
              {SOURCE_LABEL[type]}
            </span>
          </motion.span>
        ))}
      </div>

      <div className="mt-6 space-y-2.5">
        {[88, 96, 72].map((w, i) => (
          <div key={i} className="shimmer h-3 rounded-md" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}
