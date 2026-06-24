import { cn } from "@/lib/utils";

/** The Helix mark: two interwoven strands (a double helix) in an indigo tile. */
export function HelixMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.3),
        background: "linear-gradient(150deg, #6366F1 0%, #4F46E5 55%, #4338CA 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
      }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" width="64%" height="64%">
        <g
          fill="none"
          stroke="#fff"
          strokeWidth={1.9}
          strokeLinecap="round"
          opacity={0.96}
        >
          <path d="M8 4C16 7 16 9 8 12C16 15 16 17 8 20" />
          <path d="M16 4C8 7 8 9 16 12C8 15 8 17 16 20" />
          <line x1="9.5" y1="6.2" x2="14.5" y2="6.2" opacity={0.7} />
          <line x1="9.5" y1="12" x2="14.5" y2="12" opacity={0.7} />
          <line x1="9.5" y1="17.8" x2="14.5" y2="17.8" opacity={0.7} />
        </g>
      </svg>
    </span>
  );
}

export function HelixLogo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <HelixMark size={size} />
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
          Helix
        </span>
        <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
          Northwind
        </span>
      </div>
    </div>
  );
}
