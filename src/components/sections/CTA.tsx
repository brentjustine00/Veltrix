"use client";

import { MagneticButton } from "@/components/MagneticButton";

const checklist = [
  "Unlimited team members",
  "All platform modules included",
  "SOC2-ready infrastructure",
  "24/7 priority support",
  "Custom flow builder",
  "Advanced analytics & reporting",
];

export function CTA({
  onTrial,
  onDemo,
}: {
  onTrial: () => void;
  onDemo: () => void;
}) {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="h-1 w-full bg-gradient-to-r from-accent-amber via-accent-orange to-accent-rose rounded-full mb-0" />

        <div className="relative overflow-hidden rounded-b-lg border-2 border-t-0 border-accent-amber/15 bg-panel">
          <div className="absolute inset-0">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 grain" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(245,158,11,.08),transparent_50%)]" />
          </div>

          <div className="relative px-7 py-16 sm:px-12 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
              <div>
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
                  Ready To Operate
                </div>
                <h2 className="mt-4 text-4xl sm:text-5xl font-display font-bold tracking-tight">
                  The Future Of Ops<br />
                  <span className="text-muted">Starts Now.</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed max-w-lg">
                  Start free today and transform how your team works. No credit
                  card required.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <MagneticButton onClick={onTrial} variant="primary">
                    Get Early Access
                  </MagneticButton>
                  <MagneticButton onClick={onDemo} variant="secondary">
                    Book Demo
                  </MagneticButton>
                </div>
              </div>

              <div className="rounded-lg border-2 border-accent-amber/15 bg-bg/50 p-6">
                <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber mb-5">
                  What You Get
                </div>
                <div className="grid gap-3">
                  {checklist.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="h-5 w-5 rounded-sm bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center text-accent-amber text-xs">
                        ✓
                      </span>
                      <span className="text-sm text-text/90">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  {["SOC2-ready", "RBAC", "Audit trails", "Uptime SLO"].map(
                    (t) => (
                      <div
                        key={t}
                        className="rounded-md border border-accent-amber/10 bg-accent-amber/5 px-3 py-2.5 text-xs font-mono text-muted text-center"
                      >
                        {t}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

