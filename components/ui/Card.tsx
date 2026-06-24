import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface shadow-soft",
        interactive &&
          "cursor-pointer transition-all duration-150 hover:border-border-strong hover:shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
