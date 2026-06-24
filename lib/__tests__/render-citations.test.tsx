import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { renderAnswer } from "@/lib/render";
import type { CitationView } from "@/lib/engine/stream";

const cites: CitationView[] = [
  {
    index: 1,
    documentId: "a",
    sourceType: "notion",
    kind: "page",
    title: "Handbook",
    snippet: "snippet a",
    body: "body a",
    author: "Sara Lindqvist",
    authorId: "sara",
    timestamp: new Date().toISOString(),
    relative: "2 days ago",
    url: "https://example.com/a",
  },
  {
    index: 2,
    documentId: "b",
    sourceType: "slack",
    kind: "message",
    title: "Thread",
    snippet: "snippet b",
    body: "body b",
    author: "Maya Chen",
    authorId: "maya",
    timestamp: new Date().toISOString(),
    relative: "just now",
    url: "https://example.com/b",
  },
];

describe("renderAnswer", () => {
  it("turns [[n]] markers into citation markers referencing the right index", () => {
    render(<p>{renderAnswer("See [[1]] and [[2]].", cites)}</p>);
    const markers = screen.getAllByTestId("citation-marker");
    expect(markers).toHaveLength(2);
    expect(markers[0]).toHaveTextContent("1");
    expect(markers[0]).toHaveAttribute("data-citation-index", "1");
    expect(markers[1]).toHaveTextContent("2");
  });

  it("renders bold and code without leaving markup", () => {
    render(<p>{renderAnswer("Run `make bootstrap` and **20 days**.", cites)}</p>);
    expect(screen.getByText("make bootstrap").tagName).toBe("CODE");
    expect(screen.getByText("20 days").tagName).toBe("STRONG");
  });

  it("renders plain text with no markers", () => {
    render(<p>{renderAnswer("just words here", cites)}</p>);
    expect(screen.queryByTestId("citation-marker")).toBeNull();
  });
});
