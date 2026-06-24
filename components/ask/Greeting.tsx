"use client";

import { useEffect, useState } from "react";
import { CURRENT_USER } from "@/lib/data/people";

function greetingFor(hour: number): string {
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function Greeting() {
  // Compute after mount to avoid a server/client time mismatch.
  const [greeting, setGreeting] = useState("Welcome back");
  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  const firstName = CURRENT_USER.name.split(" ")[0];

  return (
    <div className="text-center">
      <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-ink">
        {greeting}, {firstName}.
      </h1>
      <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
        Ask anything about Northwind — Helix searches across all seven of your
        connected sources and cites every answer.
      </p>
    </div>
  );
}
