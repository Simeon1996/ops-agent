"use client";

import { useEffect, type ReactNode } from "react";
import { useAppStore } from "@/lib/store";
import { CommandPalette } from "@/components/CommandPalette";

/** Client provider boundary: global ⌘K shortcut + the command palette. */
export function Providers({ children }: { children: ReactNode }) {
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const { commandOpen } = useAppStore.getState();
        setCommandOpen(!commandOpen);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setCommandOpen]);

  return (
    <>
      {children}
      <CommandPalette />
    </>
  );
}
