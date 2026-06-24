"use client";

import type { ReactNode } from "react";

// Client provider boundary. Zustand needs no React provider, so this currently
// just establishes the client tree; the ⌘K command palette mounts here later.
export function Providers({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
