"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const phases = [
  {
    k: "01",
    title: "Automate Repetitive Work",
    copy: "Design flows once — VELTRIX orchestrates triggers, routing, approvals, and retry logic with full audit trails.",
  },
  {
    k: "02",
    title: "Track Real Growth",
    copy: "One operating truth: revenue, retention, activation, and risk — linked to the work that drives it.",
  },
  {
    k: "03",
    title: "Organize Your Team",
    copy: "Workspaces unify tasks, automations, and owners — so teams move as one system, not a set of tools.",
  },
  {
    k: "04",
    title: "Scale Without Chaos",
    copy: "Ship new processes without breaking old ones. Governance, permissions, and guardrails built in.",
  },
];

function phaseTint(i: number) {
  if (i === 0) return "border-accent-amber";
  if (i === 1) return "border-accent-orange";
  if (i === 2) return "border-accent-rose";
  return "border-accent-amber";
}

export function ProductStoryPinned() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);

  const markers = useMemo(() => phases.map((_, i) => `phase-${i}`), []);

  useEffect(() => {
    const nodes = markers
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => Boolean(n));

    if (nodes.length === 0) return;

    let rafId = 0;
    const update = () => {
      const viewportMid = (window.innerHeight || 0) * 0.42;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const dist = Math.abs(mid - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }

      setActive(bestIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [markers]);

  return (
    <section
      id="solutions"
      ref={rootRef}
      className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6"
    >
      <div>
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
          How It Works
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold tracking-tight">
          A product narrative you can<br />
          <span className="text-muted">scroll through.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-muted leading-relaxed">
          Each phase upgrades your operations — the dashboard follows along as
          you explore.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-10">
        {/* Desktop-only operations panel */}
        <div className="relative order-1 hidden lg:block lg:order-1 lg:sticky lg:top-28 self-start">
          <div
            className={cn(
              "relative overflow-hidden rounded-lg border-2 bg-panel",
              "transition-colors duration-500",
              phaseTint(active)
            )}
            style={{ borderTopWidth: "3px" }}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-accent-amber/10">
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent-amber">
                VELTRIX // OPERATIONS
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-amber pulse-amber" />
                <span className="text-[10px] font-mono text-muted">
                  PHASE {active + 1}/4
                </span>
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-12 md:col-span-5 rounded-md border border-accent-amber/10 p-3">
                  <div className="text-[10px] font-mono uppercase text-muted">
                    Ops Score
                  </div>
                  <div className="mt-2 text-3xl font-display font-bold">
                    {["92", "94", "96", "98"][active]}
                    <span className="text-sm text-muted font-normal ml-1">
                      /100
                    </span>
                  </div>
                  <div className="mt-3 h-14 rounded-md bg-accent-amber/5 border border-accent-amber/8" />
                </div>
                <div className="col-span-12 md:col-span-7 rounded-md border border-accent-amber/10 p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-mono uppercase text-muted">
                      Dashboard
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-12 gap-2">
                    <div className="col-span-6 h-10 rounded-md bg-accent-amber/5 border border-accent-amber/8" />
                    <div className="col-span-6 h-10 rounded-md bg-accent-orange/5 border border-accent-orange/8" />
                    <div className="col-span-12 h-14 rounded-md bg-accent-amber/5 border border-accent-amber/8" />
                  </div>
                </div>
                <div className="col-span-12 rounded-md border border-accent-amber/10 p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-mono uppercase text-muted">
                      Activity Feed
                    </div>
                    <div className="text-[10px] font-mono text-accent-amber">
                      live
                    </div>
                  </div>
                  <div className="mt-2 grid gap-2">
                    {[
                      [
                        "Automation",
                        [
                          "Flow compiled",
                          "Policy checks",
                          "Retries tuned",
                          "Guardrails enforced",
                        ][active],
                      ],
                      [
                        "Growth",
                        [
                          "Attribution linked",
                          "Forecast recalculated",
                          "Owners aligned",
                          "Signals stabilized",
                        ][active],
                      ],
                      [
                        "Team",
                        [
                          "Assignments routed",
                          "Standups collapsed",
                          "Workspaces clean",
                          "Ops noise down",
                        ][active],
                      ],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between rounded-md border border-accent-amber/8 px-3 py-2"
                      >
                        <div className="text-[11px] font-mono text-muted">
                          {k}
                        </div>
                        <div className="text-[11px] font-mono text-text/90">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative order-2 lg:order-2">
          <div className="grid gap-4">
            {phases.map((p, i) => (
              <button
                key={p.k}
                id={`phase-${i}`}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "group/card rounded-lg border-2 p-6 cursor-pointer text-left",
                  "transition-all duration-200 ease-out",
                  i === active
                    ? "border-accent-amber/50 bg-accent-amber/8"
                    : "border-accent-amber/15 bg-panel/50 hover:border-accent-amber/35 hover:bg-accent-amber/[.04]"
                )}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div
                      className={cn(
                        "text-xs font-mono font-bold transition-colors duration-200",
                        i === active
                          ? "text-accent-amber"
                          : "text-muted/75 group-hover/card:text-accent-amber/85"
                      )}
                    >
                      {p.k}
                    </div>
                    <div
                      className={cn(
                        "mt-2 text-xl font-display font-bold tracking-tight transition-colors duration-200",
                        i === active
                          ? "text-text"
                          : "text-text/90 group-hover/card:text-text"
                      )}
                    >
                      {p.title}
                    </div>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed transition-colors duration-200",
                        i === active
                          ? "text-muted"
                          : "text-muted/85 group-hover/card:text-muted"
                      )}
                    >
                      {p.copy}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "shrink-0 rounded-md border px-3 py-1.5 text-[10px] font-mono uppercase transition-all duration-200",
                      "hidden lg:inline-flex",
                      i === active
                        ? "border-accent-amber/50 text-accent-amber bg-accent-amber/15"
                        : "border-accent-amber/15 text-muted/75 group-hover/card:border-accent-amber/30 group-hover/card:text-accent-amber/75 group-hover/card:bg-accent-amber/5"
                    )}
                  >
                    {i === active ? "ACTIVE" : "VIEW"}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
