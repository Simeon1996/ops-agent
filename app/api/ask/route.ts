import { resolveAnswer } from "@/lib/engine/answer";
import type { AskEvent } from "@/lib/engine/stream";
import type { SourceType } from "@/lib/data/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALL_SOURCES: SourceType[] = [
  "slack",
  "drive",
  "notion",
  "confluence",
  "jira",
  "github",
  "sop",
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Break the answer into small chunks so it streams like a model is typing it.
function chunkText(text: string, size = 3): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks;
}

export async function POST(req: Request): Promise<Response> {
  let query = "";
  let enabled: SourceType[] = ALL_SOURCES;

  try {
    const body = (await req.json()) as {
      query?: string;
      enabledSources?: SourceType[];
    };
    query = String(body.query ?? "");
    if (Array.isArray(body.enabledSources)) {
      enabled = body.enabledSources.filter((s): s is SourceType =>
        ALL_SOURCES.includes(s),
      );
    }
  } catch {
    // fall through with defaults
  }

  const resolved = resolveAnswer(query, enabled);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: AskEvent) =>
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));

      // 1) "Searching across your sources…"
      send({
        type: "thinking",
        sources: resolved.sources,
        category: resolved.category,
      });
      await delay(700);

      // 2) Stream the answer text token by token.
      for (const chunk of chunkText(resolved.markdown)) {
        send({ type: "token", value: chunk });
        await delay(11);
      }

      // 3) Citations and follow-ups, then close.
      send({ type: "citations", citations: resolved.citations });
      await delay(120);
      send({ type: "followups", items: resolved.followups });
      send({ type: "done" });
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
