"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { cn } from "@/lib/cn";

const modules = [
  {
    num: "01",
    title: "AI Automation",
    desc: "Turn messy ops into deterministic flows with agent-grade triggers, routing, and retry logic.",
    preview: {
      metric: "47 flows",
      status: "All healthy",
      bars: [85, 72, 91, 68, 95],
    },
  },
  {
    num: "02",
    title: "Analytics Engine",
    desc: "Revenue, retention, risk — modeled into a single operating truth for your team.",
    preview: {
      metric: "$182k MRR",
      status: "+12% MoM",
      bars: [60, 78, 85, 90, 88],
    },
  },
  {
    num: "03",
    title: "CRM Sync",
    desc: "Bi-directional, conflict-safe sync with identity-aware mappings across all your tools.",
    preview: {
      metric: "2.4k contacts",
      status: "Synced",
      bars: [92, 88, 76, 84, 90],
    },
  },
  {
    num: "04",
    title: "Team Workspace",
    desc: "A shared command layer for teams shipping faster than meetings allow.",
    preview: {
      metric: "320 active",
      status: "Online now",
      bars: [70, 82, 65, 90, 78],
    },
  },
  {
    num: "05",
    title: "Custom Flows",
    desc: "Compose operations visually; ship changes without rewriting logic.",
    preview: {
      metric: "12 flows",
      status: "Deployed",
      bars: [88, 75, 92, 60, 85],
    },
  },
  {
    num: "06",
    title: "Smart Reports",
    desc: "Narrative summaries that explain the why — not just the what.",
    preview: {
      metric: "NPS 62",
      status: "+4 MoM",
      bars: [55, 70, 82, 90, 95],
    },
  },
];

export function PlatformModules() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="platform"
      className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6"
    >
      <div>
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
          Platform
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Modular by design.
          <br />
          <span className="text-muted">Precise by default.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-muted leading-relaxed">
          Six composable modules that feel like one product — unified, fast, and
          built for teams who move quickly.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-0 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
        <div className="space-y-0">
          {modules.map((item, idx) => (
            <button
              key={item.num}
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
              className={cn(
                "group w-full text-left py-5 px-5 border-l-3 transition-all duration-200",
                idx === active
                  ? "border-l-accent-amber bg-accent-amber/5"
                  : "border-l-accent-amber/10 hover:border-l-accent-amber/40 hover:bg-accent-amber/[.02]"
              )}
              style={{ borderLeftWidth: "3px" }}
            >
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "text-xs font-mono font-bold mt-0.5 transition-colors",
                    idx === active ? "text-accent-amber" : "text-muted/50"
                  )}
                >
                  {item.num}
                </span>
                <div>
                  <div
                    className={cn(
                      "text-sm font-semibold tracking-tight transition-colors",
                      idx === active ? "text-text" : "text-muted"
                    )}
                  >
                    {item.title}
                  </div>
                  {idx === active ? (
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  ) : null}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="relative mt-8 lg:mt-0">
          <div className="sticky top-32">
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border-2 border-accent-amber/15 bg-panel overflow-hidden"
              >
                <div className="flex items-center justify-between px-5 py-3 border-b border-accent-amber/10">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-accent-amber">
                    {modules[active].title}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent-amber/60 pulse-amber" />
                    <span className="text-[10px] text-muted uppercase">Live</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-display font-bold">
                      {modules[active].preview.metric}
                    </div>
                    <div className="text-xs text-accent-amber font-medium">
                      {modules[active].preview.status}
                    </div>
                  </div>

                  <div className="mt-6 flex items-end gap-2 h-32">
                    {modules[active].preview.bars.map((h, i) => (
                      <m.div
                        key={i}
                        className="flex-1 rounded-sm bg-accent-amber/20 relative overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.5, delay: i * 0.06 }}
                      >
                        <div
                          className="absolute inset-x-0 bottom-0 bg-accent-amber/50"
                          style={{ height: `${Math.min(100, h + 15)}%` }}
                        />
                      </m.div>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-2">
                    {[
                      ["Status", "Operational"],
                      ["Last sync", "< 1 min ago"],
                      ["Health", "██████████ 100%"],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between rounded-md border border-accent-amber/8 px-3 py-2"
                      >
                        <div className="text-[11px] text-muted font-mono">{k}</div>
                        <div className="text-[11px] font-mono">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
