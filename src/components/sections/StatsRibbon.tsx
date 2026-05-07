"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";

const items = [
  "◆ 5,200 Tasks Automated Today",
  "◆ 99.99% Uptime",
  "◆ 320 Teams Active Now",
  "◆ $2.1M Revenue Tracked",
  "◆ 87% Efficiency Increase",
];

export function StatsRibbon() {
  const sequence = useMemo(() => [...items, ...items], []);

  return (
    <section aria-label="Live stats" className="relative">
      <div className="relative overflow-hidden border-y border-accent-amber/10 bg-panel/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,158,11,.06),transparent_55%)]" />
        <div className="relative py-3.5">
          <div
            className="flex w-max gap-4 pr-4 marquee-left"
          >
            {sequence.map((t, i) => (
              <div
                key={`${t}-${i}`}
                className={cn(
                  "flex items-center gap-2 rounded-md border border-accent-amber/10 bg-surface/50",
                  "px-4 py-2 text-xs font-medium text-muted"
                )}
              >
                <span className="whitespace-nowrap">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
