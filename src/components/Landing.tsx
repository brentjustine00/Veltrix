"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { LenisProvider } from "@/components/LenisProvider";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { Modal } from "@/components/Modal";
import { MotionProvider } from "@/components/MotionProvider";
import { Hero } from "@/components/sections/Hero";
import { StatsRibbon } from "@/components/sections/StatsRibbon";
import { Footer } from "@/components/Footer";
import { MagneticButton } from "@/components/MagneticButton";
import { cn } from "@/lib/cn";

const PlatformModules = dynamic(
  () =>
    import("@/components/sections/PlatformModules").then((m) => m.PlatformModules),
  { ssr: false }
);
const ProductStoryPinned = dynamic(
  () =>
    import("@/components/sections/ProductStoryPinned").then(
      (m) => m.ProductStoryPinned
    ),
  { ssr: false }
);
const WhyChoose = dynamic(
  () => import("@/components/sections/WhyChoose").then((m) => m.WhyChoose),
  { ssr: false }
);
const SecurityNetwork = dynamic(
  () =>
    import("@/components/sections/SecurityNetwork").then((m) => m.SecurityNetwork),
  { ssr: false }
);
const SocialProof = dynamic(
  () => import("@/components/sections/SocialProof").then((m) => m.SocialProof),
  { ssr: false }
);
const CTA = dynamic(
  () => import("@/components/sections/CTA").then((m) => m.CTA),
  { ssr: false }
);

export function Landing() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [trialSent, setTrialSent] = useState(false);
  const [demoSent, setDemoSent] = useState(false);
  const [mobileCta, setMobileCta] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setMobileCta(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showMobileCta = mobileCta && !navOpen;

  return (
    <LenisProvider>
      <MotionProvider>
        <div
          className="relative min-h-screen bg-bg text-text overflow-x-clip"
          suppressHydrationWarning
        >
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 grid-bg" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,158,11,.05),transparent_38%),radial-gradient(circle_at_80%_30%,rgba(251,113,133,.04),transparent_45%)]" />
          </div>

          <CursorSpotlight />
          <Navbar
            onTrial={() => {
              setTrialSent(false);
              setTrialOpen(true);
            }}
            onDemo={() => {
              setDemoSent(false);
              setDemoOpen(true);
            }}
            onMobileMenuChange={setNavOpen}
          />

          <main className="relative z-[2]">
            <Hero
              onTrial={() => {
                setTrialSent(false);
                setTrialOpen(true);
              }}
              onDemo={() => {
                setDemoSent(false);
                setDemoOpen(true);
              }}
            />
            <StatsRibbon />
            <PlatformModules />
            <ProductStoryPinned />
            <WhyChoose />
            <SecurityNetwork />
            <SocialProof />
            <CTA
              onTrial={() => {
                setTrialSent(false);
                setTrialOpen(true);
              }}
              onDemo={() => {
                setDemoSent(false);
                setDemoOpen(true);
              }}
            />
          </main>

          <Footer />

          <div className="h-20 md:hidden" aria-hidden="true" />

          <Modal
            open={trialOpen}
            title="Get Early Access"
            onClose={() => setTrialOpen(false)}
          >
            {trialSent ? (
              <div>
                <div className="text-lg font-display font-bold tracking-tight">
                  You&apos;re in.
                </div>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  We&apos;ll send your invite shortly. This is a demo flow — wire it
                  to your auth provider when ready.
                </p>
                <div className="mt-6">
                  <MagneticButton
                    onClick={() => setTrialOpen(false)}
                    variant="primary"
                    className="w-full"
                  >
                    Close
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setTrialSent(true);
                }}
              >
                <div className="grid gap-2">
                  <label
                    className="text-xs font-semibold uppercase tracking-wider text-accent-amber"
                    htmlFor="trial-email"
                  >
                    Email
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="h-12 rounded-lg bg-bg border-2 border-accent-amber/15 px-4 text-sm outline-none focus:border-accent-amber/50 transition-colors"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    className="text-xs font-semibold uppercase tracking-wider text-accent-amber"
                    htmlFor="trial-company"
                  >
                    Company
                  </label>
                  <input
                    id="trial-company"
                    type="text"
                    required
                    placeholder="Company name"
                    className="h-12 rounded-lg bg-bg border-2 border-accent-amber/15 px-4 text-sm outline-none focus:border-accent-amber/50 transition-colors"
                  />
                </div>
                <div className="mt-2 grid gap-2">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    className="w-full"
                  >
                    Request access
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setTrialOpen(false)}
                    className="w-full rounded-lg border border-accent-amber/15 px-4 py-3 text-sm text-muted hover:text-text hover:border-accent-amber/30 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </Modal>

          <Modal
            open={demoOpen}
            title="Book a Demo"
            onClose={() => setDemoOpen(false)}
          >
            {demoSent ? (
              <div>
                <div className="text-lg font-display font-bold tracking-tight">
                  Demo requested.
                </div>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  We&apos;ll reach out with times. This is a demo flow — wire it to
                  your scheduling tool (Calendly, etc.) when ready.
                </p>
                <div className="mt-6">
                  <MagneticButton
                    onClick={() => setDemoOpen(false)}
                    variant="primary"
                    className="w-full"
                  >
                    Close
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDemoSent(true);
                }}
              >
                <div className="grid gap-2">
                  <label
                    className="text-xs font-semibold uppercase tracking-wider text-accent-amber"
                    htmlFor="demo-name"
                  >
                    Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="h-12 rounded-lg bg-bg border-2 border-accent-amber/15 px-4 text-sm outline-none focus:border-accent-amber/50 transition-colors"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    className="text-xs font-semibold uppercase tracking-wider text-accent-amber"
                    htmlFor="demo-email"
                  >
                    Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="h-12 rounded-lg bg-bg border-2 border-accent-amber/15 px-4 text-sm outline-none focus:border-accent-amber/50 transition-colors"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    className="text-xs font-semibold uppercase tracking-wider text-accent-amber"
                    htmlFor="demo-note"
                  >
                    What are you automating?
                  </label>
                  <textarea
                    id="demo-note"
                    rows={4}
                    placeholder="Give us a quick summary…"
                    className="rounded-lg bg-bg border-2 border-accent-amber/15 px-4 py-3 text-sm outline-none focus:border-accent-amber/50 transition-colors"
                  />
                </div>
                <div className="mt-2 grid gap-2">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    className="w-full"
                  >
                    Request demo
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setDemoOpen(false)}
                    className="w-full rounded-lg border border-accent-amber/15 px-4 py-3 text-sm text-muted hover:text-text hover:border-accent-amber/30 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </Modal>

          <div
            className={cn(
              "fixed inset-x-0 bottom-0 z-[68] md:hidden pb-[calc(env(safe-area-inset-bottom)+20px)]",
              "transition-all duration-250 ease-out will-change-transform",
              showMobileCta
                ? "translate-y-0 opacity-100 pointer-events-auto"
                : "translate-y-6 opacity-0 pointer-events-none"
            )}
            aria-hidden={!showMobileCta}
          >
            <div className="mx-auto max-w-7xl px-4">
              <div className="rounded-lg bg-panel/95 md:bg-panel/90 border-2 border-accent-amber/15 md:backdrop-blur-lg p-3 shadow-[var(--shadow-soft)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs text-muted font-medium">
                    Start free, upgrade later.
                  </div>
                  <MagneticButton
                    onClick={() => {
                      setTrialSent(false);
                      setTrialOpen(true);
                    }}
                    variant="primary"
                  >
                    Get Access
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionProvider>
    </LenisProvider>
  );
}
