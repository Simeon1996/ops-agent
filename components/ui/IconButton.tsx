import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  label: string;
  active?: boolean;
}

/** Square, quiet icon button with an accessible label. */
export function IconButton({ children, label, active, className, ...rest }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors",
        "hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        active && "bg-accent-soft text-accent-ink",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
