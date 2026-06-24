import { describe, it, expect } from "vitest";
import { parseAskStream, type AskEvent } from "@/lib/engine/stream";

function streamFrom(chunks: Uint8Array[]): Response {
  const body = new ReadableStream({
    start(controller) {
      for (const c of chunks) controller.enqueue(c);
      controller.close();
    },
  });
  return new Response(body);
}

describe("parseAskStream", () => {
  it("parses NDJSON events even when chunks split mid-line", async () => {
    const events: AskEvent[] = [
      { type: "thinking", sources: ["slack", "notion"], category: "Policy lookup" },
      { type: "token", value: "Full-time " },
      { type: "token", value: "employees…" },
      { type: "done" },
    ];
    const ndjson = events.map((e) => JSON.stringify(e)).join("\n") + "\n";
    const enc = new TextEncoder();
    const mid = Math.floor(ndjson.length / 2);
    const chunks = [enc.encode(ndjson.slice(0, mid)), enc.encode(ndjson.slice(mid))];

    const got: AskEvent[] = [];
    await parseAskStream(streamFrom(chunks), (e) => got.push(e));

    expect(got).toEqual(events);
  });

  it("handles a final line without a trailing newline", async () => {
    const enc = new TextEncoder();
    const ndjson = JSON.stringify({ type: "done" });
    const got: AskEvent[] = [];
    await parseAskStream(streamFrom([enc.encode(ndjson)]), (e) => got.push(e));
    expect(got).toEqual([{ type: "done" }]);
  });
});
