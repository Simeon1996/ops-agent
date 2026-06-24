import { describe, it, expect } from "vitest";
import { relativeTime, isoAgo } from "@/lib/time";

describe("relativeTime", () => {
  const now = new Date("2026-06-24T12:00:00.000Z");
  const ago = (ms: number) => new Date(now.getTime() - ms).toISOString();

  const SEC = 1000;
  const MIN = 60 * SEC;
  const HOUR = 60 * MIN;
  const DAY = 24 * HOUR;

  it("reports recent moments as 'just now'", () => {
    expect(relativeTime(ago(10 * SEC), now)).toBe("just now");
  });

  it("formats minutes", () => {
    expect(relativeTime(ago(MIN), now)).toBe("1 minute ago");
    expect(relativeTime(ago(5 * MIN), now)).toBe("5 minutes ago");
  });

  it("formats hours", () => {
    expect(relativeTime(ago(3 * HOUR), now)).toBe("3 hours ago");
  });

  it("formats days", () => {
    expect(relativeTime(ago(2 * DAY), now)).toBe("2 days ago");
  });

  it("formats weeks", () => {
    expect(relativeTime(ago(21 * DAY), now)).toBe("3 weeks ago");
  });

  it("formats months", () => {
    expect(relativeTime(ago(60 * DAY), now)).toBe("2 months ago");
  });

  it("round-trips with isoAgo", () => {
    expect(relativeTime(isoAgo(5, now.getTime()), now)).toBe("5 minutes ago");
  });
});
