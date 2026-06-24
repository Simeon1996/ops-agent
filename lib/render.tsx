import { Fragment, type ReactNode } from "react";
import { CitationMarker } from "@/components/convo/CitationMarker";
import type { CitationView } from "@/lib/engine/stream";

// Inline formatting: **bold** and `code`.
function renderFormatted(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    if (m.index > last) {
      nodes.push(<Fragment key={`${keyBase}-t${i}`}>{text.slice(last, m.index)}</Fragment>);
    }
    const tok = m[0];
    if (tok.startsWith("**")) {
      nodes.push(
        <strong key={`${keyBase}-b${i}`} className="font-semibold text-ink">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(
        <code
          key={`${keyBase}-c${i}`}
          className="rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[0.82em] text-ink-soft"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    }
    last = m.index + tok.length;
    i += 1;
  }
  if (last < text.length) {
    nodes.push(<Fragment key={`${keyBase}-t${i}`}>{text.slice(last)}</Fragment>);
  }
  return nodes;
}

/**
 * Render a line of answer text into React nodes, turning `[[n]]` markers into
 * inline <CitationMarker> elements and handling **bold** / `code`.
 */
export function renderAnswer(text: string, citations: CitationView[]): ReactNode[] {
  const nodes: ReactNode[] = [];
  const re = /\[\[(\d+)\]\]/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    if (m.index > last) {
      nodes.push(...renderFormatted(text.slice(last, m.index), `seg${i}`));
    }
    const idx = Number(m[1]);
    nodes.push(
      <CitationMarker key={`cite${i}`} index={idx} citation={citations[idx - 1]} />,
    );
    last = m.index + m[0].length;
    i += 1;
  }
  if (last < text.length) {
    nodes.push(...renderFormatted(text.slice(last), `seg${i}`));
  }
  return nodes;
}
