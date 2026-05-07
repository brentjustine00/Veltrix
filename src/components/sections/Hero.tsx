"use client";

import dynamic from "next/dynamic";
import { m } from "framer-motion";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/MagneticButton";

const HeroTerminal = dynamic(
  () => import("./HeroTerminal").then((m) => m.HeroTerminal),
  { ssr: false, loading: () => null }
);

export function Hero({
  onTrial,
  onDemo,
}: {
  onTrial: () => void;
  onDemo: () => void;
}) {
  return (
    <section id="top" className="relative overflow-hidden min-h-[92vh]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 grain" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(245,158,11,.10),transparent_42%),radial-gradient(circle_at_75%_60%,rgba(251,113,133,.06),transparent_48%)]" />
      </div>

      <div className="relative w-full px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-12 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(380px,500px)] lg:gap-16 items-start max-w-7xl mx-auto">
          <div className="relative z-[2]">
            <m.div
              className="inline-flex items-center gap-2 rounded-md bg-accent-amber/10 border border-accent-amber/20 px-4 py-2 text-xs font-medium uppercase tracking-wider text-accent-amber"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-amber pulse-amber" />
              Now in Early Access
            </m.div>

            <m.h1
              className={cn(
                "mt-7 text-[42px] leading-[1.04] tracking-tight sm:text-[60px] md:text-[72px]",
                "font-display font-bold"
              )}
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {["Intelligence That", "Runs The Room."].map((line) => (
                <m.span
                  key={line}
                  className="block"
                  variants={{
                    hidden: { y: 24, opacity: 0 },
                    show: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
                    },
                  }}
                >
                  {line}
                </m.span>
              ))}
            </m.h1>

            <m.p
              className="mt-6 max-w-lg text-base sm:text-lg text-muted leading-relaxed"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: [0.2, 0.8, 0.2, 1],
              }}
            >
              One engine to automate operations, align teams, and unlock growth —
              without the chaos of scaling.
            </m.p>

            <m.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: [0.2, 0.8, 0.2, 1],
              }}
            >
              <MagneticButton onClick={onTrial} variant="primary">
                Get Early Access
              </MagneticButton>
              <MagneticButton onClick={onDemo} variant="secondary">
                See It In Action
              </MagneticButton>
            </m.div>

            <m.div
              className="mt-10 flex items-center gap-6 text-xs text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {[
                { icon: "◆", text: "Bank-grade security" },
                { icon: "◆", text: "99.99% uptime SLO" },
                { icon: "◆", text: "Built for scale" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <span className="text-accent-amber text-[8px]">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </m.div>
          </div>

          <m.div
            className="relative z-[2] mt-4 lg:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.9,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            <HeroTerminal />

            <m.div
              className="absolute -top-4 -right-2 sm:-right-4 z-20 rounded-lg bg-panel border-2 border-accent-amber/25 px-4 py-3 shadow-[var(--shadow-soft)]"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Pipeline
              </div>
              <div className="mt-1 text-xl font-bold font-display">
                1.8×{" "}
                <span className="text-xs text-accent-amber font-normal">↑</span>
              </div>
            </m.div>

            <m.div
              className="hidden sm:block absolute -bottom-6 -left-4 z-20 rounded-lg bg-panel border-2 border-accent-amber/20 px-4 py-3 shadow-[var(--shadow-soft)]"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-amber pulse-amber" />
                <span className="text-[10px] uppercase tracking-wider text-muted">
                  Risk: Stable
                </span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {[
                  ["Ops", "0.12"],
                  ["Rev", "0.08"],
                  ["CS", "0.06"],
                ].map(([k, v]) => (
                  <div key={k} className="text-center">
                    <div className="text-[9px] text-muted">{k}</div>
                    <div className="text-xs font-semibold">{v}</div>
                  </div>
                ))}
              </div>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
