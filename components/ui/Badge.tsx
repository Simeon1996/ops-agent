import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "neutral" | "accent" | "success" | "outline";

const VARIANTS: Record<Variant, string> = {
  neutral: "bg-subtle text-ink-soft",
  accent: "bg-accent-soft text-accent-ink",
  success: "bg-success-soft text-success",
  outline: "border border-border text-muted",
};

export function Badge({
  children,
  variant = "neutral",
  mono = false,
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none",
        mono && "font-mono tracking-tight",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
