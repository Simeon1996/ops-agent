// Time helpers shared across the corpus and UI.
//
// The demo stores artifact ages (in minutes) rather than fixed dates, so that
// relative timestamps ("2 days ago") stay believable whenever the demo is run.
// `isoAgo` builds the stored ISO timestamps; `relativeTime` (added later) formats
// them back into human strings.

const MINUTE = 60 * 1000;

/** ISO string for a moment `minutes` before `now`. */
export function isoAgo(minutes: number, now: number = Date.now()): string {
  return new Date(now - minutes * MINUTE).toISOString();
}

// Convenience builders for readable corpus definitions.
export const minutes = (n: number) => n;
export const hours = (n: number) => n * 60;
export const days = (n: number) => n * 60 * 24;
export const weeks = (n: number) => n * 60 * 24 * 7;

function plural(n: number, unit: string): string {
  return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}

/** Human "n units ago" string for an ISO timestamp. */
export function relativeTime(iso: string, now: Date = new Date()): string {
  const seconds = Math.max(0, (now.getTime() - new Date(iso).getTime()) / 1000);
  if (seconds < 45) return "just now";

  const mins = Math.round(seconds / 60);
  if (mins < 60) return plural(mins, "minute");

  const hrs = Math.round(mins / 60);
  if (hrs < 24) return plural(hrs, "hour");

  const day = Math.round(hrs / 24);
  if (day < 7) return plural(day, "day");
  if (day < 30) return plural(Math.round(day / 7), "week");

  const months = Math.round(day / 30);
  if (months < 12) return plural(months, "month");

  return plural(Math.round(day / 365), "year");
}
