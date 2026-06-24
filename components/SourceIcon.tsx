import { cn } from "@/lib/utils";
import type { SourceType } from "@/lib/data/types";

const GITHUB_PATH =
  "M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.2 11.16.6.1.82-.25.82-.56v-2.18c-3.34.71-4.04-1.59-4.04-1.59-.55-1.36-1.33-1.73-1.33-1.73-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.1-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.35 1.24-3.18-.13-.3-.54-1.52.12-3.16 0 0 1-.32 3.3 1.21a11.5 11.5 0 0 1 6 0C17 4.7 18 5.02 18 5.02c.66 1.64.25 2.86.12 3.16.77.83 1.24 1.89 1.24 3.18 0 4.54-2.81 5.53-5.49 5.83.43.37.81 1.1.81 2.22v3.29c0 .32.21.68.82.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5z";

// Each source renders as an app-style rounded tile in its real brand color,
// with a simple white glyph. Color is how the UI signals provenance, so these
// are the only place brand colors appear.

interface Props {
  type: SourceType;
  size?: number;
  className?: string;
}

const TILE_BG: Record<SourceType, string> = {
  slack: "#4A154B",
  drive: "#ffffff",
  notion: "#ffffff",
  confluence: "#1868DB",
  jira: "#0C66E4",
  github: "#1F2328",
  sop: "#4F46E5",
};

// Tiles that are light need a hairline so they read on white surfaces.
const LIGHT_TILES = new Set<SourceType>(["drive", "notion"]);

function Glyph({ type }: { type: SourceType }) {
  const stroke = {
    fill: "none" as const,
    stroke: "#fff",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "slack":
      // channel hash — two vertical + two horizontal rounded bars
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke}>
            <line x1="9.5" y1="4" x2="8" y2="20" />
            <line x1="16" y1="4" x2="14.5" y2="20" />
            <line x1="4" y1="9" x2="20" y2="10.5" />
            <line x1="4" y1="13.5" x2="20" y2="15" />
          </g>
        </svg>
      );
    case "drive":
      // tri-color triangle as three rounded strokes
      return (
        <svg viewBox="0 0 24 24" width="64%" height="64%" aria-hidden>
          <g fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="18" x2="12" y2="5" stroke="#00AC47" />
            <line x1="12" y1="5" x2="19" y2="18" stroke="#2684FC" />
            <line x1="5.4" y1="18" x2="18.6" y2="18" stroke="#FFBA00" />
          </g>
        </svg>
      );
    case "notion":
      // angular Notion "N"
      return (
        <svg viewBox="0 0 24 24" width="58%" height="58%" aria-hidden>
          <g fill="none" stroke="#111" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="19" x2="7" y2="5" />
            <line x1="7" y1="5" x2="17" y2="19" />
            <line x1="17" y1="19" x2="17" y2="5" />
          </g>
        </svg>
      );
    case "confluence":
      // two interlocking arcs
      return (
        <svg viewBox="0 0 24 24" width="66%" height="66%" aria-hidden>
          <g {...stroke} strokeWidth={2.2}>
            <path d="M5 15c4-5 8-1 14 2" />
            <path d="M19 9c-4 5-8 1-14-2" />
          </g>
        </svg>
      );
    case "jira":
      // stacked chevrons forming the Jira mark
      return (
        <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
          <g {...stroke} strokeWidth={2.2}>
            <path d="M12 4l7 7-7 7-7-7z" />
            <path d="M9.5 11.5l2.5 2.5 2.5-2.5" />
          </g>
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" width="60%" height="60%" aria-hidden>
          <path d={GITHUB_PATH} fill="#fff" />
        </svg>
      );
    case "sop":
      // runbook / checklist
      return (
        <svg viewBox="0 0 24 24" width="60%" height="60%" aria-hidden>
          <g {...stroke}>
            <rect x="6" y="4" width="12" height="16" rx="2" />
            <path d="M9 9l1.6 1.6L13 8" />
            <line x1="9" y1="15" x2="15" y2="15" />
          </g>
        </svg>
      );
  }
}

export function SourceIcon({ type, size = 22, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        LIGHT_TILES.has(type) && "ring-1 ring-inset ring-black/10",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: TILE_BG[type],
        borderRadius: Math.round(size * 0.28),
      }}
    >
      <Glyph type={type} />
    </span>
  );
}
