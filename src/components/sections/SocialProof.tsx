"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP Operations",
    company: "Meridian",
    quote: "Our operations became effortless. VELTRIX replaced 6 tools overnight.",
    rating: 5,
  },
  {
    name: "Marcus Rivera",
    role: "CTO",
    company: "Helix Labs",
    quote: "Finally a platform that scales. We went from 20 to 200 without adding ops headcount.",
    rating: 5,
  },
  {
    name: "Anika Patel",
    role: "Head of Growth",
    company: "NovaBridge",
    quote: "The smartest software we've used. It predicted our churn risk weeks before we saw it.",
    rating: 5,
  },
  {
    name: "David Okonkwo",
    role: "CEO",
    company: "Stratos AI",
    quote: "Pipeline velocity tripled. This is the operating layer we wished existed years ago.",
    rating: 5,
  },
  {
    name: "Elena Vasquez",
    role: "Dir. Engineering",
    company: "CloudNine",
    quote: "RBAC, audit trails, and SOC2 readiness out of the box. Saved us 3 months of compliance work.",
    rating: 5,
  },
  {
    name: "James Wu",
    role: "COO",
    company: "TerraFlow",
    quote: "The team workspace alone was worth the switch. Everyone sees what matters.",
    rating: 5,
  },
];

function InitialsAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="h-9 w-9 rounded-md bg-accent-amber/15 border border-accent-amber/20 flex items-center justify-center text-xs font-bold text-accent-amber">
      {initials}
    </div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-accent-amber text-[10px]">★</span>
      ))}
    </div>
  );
}

export function SocialProof() {
  const row1 = useMemo(() => [...testimonials, ...testimonials], []);
  const row2 = useMemo(() => {
    const shuffled = [...testimonials.slice(3), ...testimonials.slice(0, 3)];
    return [...shuffled, ...shuffled];
  }, []);

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12">
        <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
          Social Proof
        </div>
        <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold tracking-tight">
          Quiet confidence,<br />
          <span className="text-muted">loud results.</span>
        </h2>
        <p className="mt-3 max-w-xl text-muted leading-relaxed">
          Teams who switched to VELTRIX don&apos;t go back. Here&apos;s what they say.
        </p>
      </div>

      {/* Dual marquee rows */}
      <div className="space-y-4 overflow-hidden">
        {/* Row 1 — left */}
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-bg to-transparent" />
          <div className="flex w-max gap-4 marquee-left">
            {row1.map((t, i) => (
              <div
                key={`r1-${i}`}
                className={cn(
                  "shrink-0 w-[320px] rounded-lg border border-accent-amber/10 bg-panel/60 p-5",
                  "hover:border-accent-amber/25 transition-colors"
                )}
              >
                <StarRating count={t.rating} />
                <p className="mt-3 text-sm text-text/90 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <InitialsAvatar name={t.name} />
                  <div>
                    <div className="text-xs font-semibold">{t.name}</div>
                    <div className="text-[11px] text-muted">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — right */}
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-bg to-transparent" />
          <div className="flex w-max gap-4 marquee-right">
            {row2.map((t, i) => (
              <div
                key={`r2-${i}`}
                className={cn(
                  "shrink-0 w-[320px] rounded-lg border border-accent-amber/10 bg-panel/60 p-5",
                  "hover:border-accent-amber/25 transition-colors"
                )}
              >
                <StarRating count={t.rating} />
                <p className="mt-3 text-sm text-text/90 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <InitialsAvatar name={t.name} />
                  <div>
                    <div className="text-xs font-semibold">{t.name}</div>
                    <div className="text-[11px] text-muted">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
