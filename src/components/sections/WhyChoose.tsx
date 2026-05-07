"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/cn";

const cards = [
  {
    stat: "10×",
    title: "Built for modern teams.",
    copy: "Opinionated defaults with room to customize — no brittle DIY setup.",
  },
  {
    stat: "< 1s",
    title: "Designed for speed.",
    copy: "Everything is a system: fast navigation, instant context, zero lag.",
  },
  {
    stat: "47",
    title: "Powered by intelligence.",
    copy: "VELTRIX learns the shape of your operations and suggests outcomes.",
  },
  {
    stat: "∞",
    title: "Made to scale.",
    copy: "Governance, audit trails, RBAC, and data integrity are built in from day one.",
  },
];

export function WhyChoose() {
  return (
    <section
      id="resources"
      className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6"
    >
      <div>
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
          Why VELTRIX
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Clarity over chaos,
          <br />
          <span className="text-muted">by design.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-muted leading-relaxed">
          Every feature is a product decision, not marketing filler. Built with
          the conviction that operations should feel effortless.
        </p>
      </div>

      <div className="mt-12 relative">
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((c, i) => (
            <m.div
              key={c.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className={cn(
                "relative overflow-hidden rounded-lg border-2 border-accent-amber/10",
                "bg-panel/50 p-7 hover:border-accent-amber/30 transition-colors duration-300"
              )}
              style={{ borderLeftWidth: "3px", borderLeftColor: "var(--amber)" }}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="text-3xl font-display font-bold text-accent-amber/80">
                    {c.stat}
                  </div>
                  <div className="mt-3 text-lg font-display font-semibold tracking-tight">
                    {c.title}
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {c.copy}
                  </p>
                </div>
                <div className="shrink-0 rounded-md border border-accent-amber/15 bg-accent-amber/5 px-3 py-2 text-xs font-mono text-muted">
                  0{i + 1}
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
