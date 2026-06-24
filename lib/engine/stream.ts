import type { DocKind, SourceType } from "../data/types";

// A citation as the UI needs it: a flattened, display-ready view of a document.
export interface CitationView {
  index: number;
  documentId: string;
  sourceType: SourceType;
  kind: DocKind;
  title: string;
  snippet: string;
  body: string;
  author: string;
  authorId: string;
  timestamp: string;
  relative: string;
  url: string;
  location?: string;
  badge?: string;
}

// The streaming protocol between /api/ask and the client. One JSON object per
// line (NDJSON). Order: thinking → token* → citations → followups → done.
export type AskEvent =
  | { type: "thinking"; sources: SourceType[]; category: string }
  | { type: "token"; value: string }
  | { type: "citations"; citations: CitationView[] }
  | { type: "followups"; items: string[] }
  | { type: "done" };

/**
 * Read an NDJSON stream from a fetch Response and invoke `onEvent` for each
 * parsed event, in order. Buffers partial lines, so events split across network
 * chunks are reassembled correctly.
 */
export async function parseAskStream(
  response: Response,
  onEvent: (event: AskEvent) => void,
): Promise<void> {
  const reader = response.body?.getReader();
  if (!reader) return;

  const decoder = new TextDecoder();
  let buffer = "";

  const flushLine = (line: string) => {
    const trimmed = line.trim();
    if (trimmed) onEvent(JSON.parse(trimmed) as AskEvent);
  };

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let newline: number;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      flushLine(buffer.slice(0, newline));
      buffer = buffer.slice(newline + 1);
    }
  }

  buffer += decoder.decode();
  flushLine(buffer);
}
