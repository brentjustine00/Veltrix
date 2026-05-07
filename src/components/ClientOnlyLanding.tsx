"use client";

import dynamic from "next/dynamic";

const Landing = dynamic(
  () => import("@/components/Landing").then((m) => m.Landing),
  {
    ssr: true,
    loading: () => (
      <div className="min-h-screen bg-bg text-text">
        <div className="mx-auto max-w-7xl px-6 pt-32">
          <div className="rounded-lg border-2 border-accent-amber/10 bg-panel p-8">
            <div className="h-5 w-32 rounded bg-accent-amber/10" />
            <div className="mt-6 h-14 w-[min(520px,100%)] rounded bg-accent-amber/5" />
            <div className="mt-3 h-14 w-[min(440px,100%)] rounded bg-accent-amber/5" />
            <div className="mt-8 flex gap-3">
              <div className="h-12 w-40 rounded-lg bg-accent-amber/15" />
              <div className="h-12 w-36 rounded-lg bg-accent-amber/5 border border-accent-amber/10" />
            </div>
          </div>
        </div>
      </div>
    ),
  }
);

export function ClientOnlyLanding() {
  return <Landing />;
}
