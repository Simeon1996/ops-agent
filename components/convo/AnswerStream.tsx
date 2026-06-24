"use client";

import { renderAnswer } from "@/lib/render";
import { cn } from "@/lib/utils";
import type { CitationView } from "@/lib/engine/stream";

interface Block {
  kind: "heading" | "bullets" | "paragraph";
  text?: string;
  items?: string[];
}

// Hide a half-streamed citation marker (e.g. "[[1") so it doesn't flash as text.
function stripPartialMarker(text: string): string {
  return text.replace(/\[\[?\d*$/, "");
}

function parseBlocks(markdown: string): Block[] {
  return markdown
    .split(/\n{2,}/)
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw): Block => {
      if (raw.startsWith("## ")) {
        return { kind: "heading", text: raw.slice(3) };
      }
      const lines = raw.split("\n");
      if (lines.every((l) => l.startsWith("- "))) {
        return { kind: "bullets", items: lines.map((l) => l.slice(2)) };
      }
      return { kind: "paragraph", text: raw };
    });
}

export function AnswerStream({
  markdown,
  citations,
  streaming,
}: {
  markdown: string;
  citations: CitationView[];
  streaming: boolean;
}) {
  const blocks = parseBlocks(streaming ? stripPartialMarker(markdown) : markdown);

  return (
    <div className="space-y-4 text-[15px] leading-[1.7] text-ink-soft">
      {blocks.map((block, bi) => {
        const isLast = bi === blocks.length - 1;
        const caret = streaming && isLast;

        if (block.kind === "heading") {
          return (
            <h3
              key={bi}
              className={cn(
                "pt-1 text-[15px] font-semibold tracking-[-0.01em] text-ink",
                caret && "helix-caret",
              )}
            >
              {renderAnswer(block.text ?? "", citations)}
            </h3>
          );
        }

        if (block.kind === "bullets") {
          const items = block.items ?? [];
          return (
            <ul key={bi} className="space-y-2">
              {items.map((item, ii) => (
                <li key={ii} className="flex gap-2.5">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                  <span className={cn(caret && ii === items.length - 1 && "helix-caret")}>
                    {renderAnswer(item, citations)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bi} className={cn(caret && "helix-caret")}>
            {renderAnswer(block.text ?? "", citations)}
          </p>
        );
      })}

      {streaming && blocks.length === 0 && (
        <p className="helix-caret text-muted">&nbsp;</p>
      )}
    </div>
  );
}
