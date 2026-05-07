"use client";

import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/MagneticButton";

const navItems = [
  { id: "platform", label: "Platform" },
  { id: "solutions", label: "Solutions" },
  { id: "resources", label: "Resources" },
  { id: "security", label: "Security" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar({
  onTrial,
  onDemo,
  onMobileMenuChange,
}: {
  onTrial: () => void;
  onDemo?: () => void;
  onMobileMenuChange?: (open: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const underlineId = "nav-underline";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onNav = (id: string) => {
    setOpen(false);
    onMobileMenuChange?.(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const closeMenu = () => {
    setOpen(false);
    onMobileMenuChange?.(false);
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-[70]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "mt-3 flex items-center justify-between py-4 px-1",
            "transition-all duration-300 border-b",
            scrolled
              ? "border-accent-amber/15 bg-bg/90 md:backdrop-blur-lg"
              : "border-transparent"
          )}
        >
          <button
            onClick={() => onNav("top")}
            className="flex items-center gap-2.5"
            aria-label="VELTRIX AI Home"
          >
            <span className="relative grid h-8 w-8 place-items-center">
              <span className="h-3 w-3 rotate-45 bg-accent-amber" />
            </span>
            <span className="text-sm font-display font-bold tracking-[0.2em] uppercase">
              VELTRIX
            </span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onMouseEnter={() => setActive(item.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(item.id)}
                onBlur={() => setActive(null)}
                onClick={() => onNav(item.id)}
                className="relative text-[13px] font-medium uppercase tracking-wider text-muted hover:text-text transition-colors"
              >
                {item.label}
                {active === item.id ? (
                  <m.span
                    layoutId={underlineId}
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-accent-amber"
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <MagneticButton onClick={onTrial} variant="primary">
              Get Early Access
            </MagneticButton>
          </div>

          <button
            className="md:hidden rounded-lg px-3 py-2 border border-accent-amber/20"
            aria-label="Open menu"
            onClick={() => {
              const next = !open;
              setOpen(next);
              onMobileMenuChange?.(next);
            }}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-5 bg-accent-amber transition-transform",
                  open && "translate-y-[4px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 bg-accent-amber/60 transition-opacity",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 bg-accent-amber transition-transform",
                  open && "-translate-y-[4px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div className="md:hidden">
          <button
            aria-label="Close menu"
            className="fixed inset-x-0 top-[76px] bottom-0 z-[69] bg-black/60"
            onClick={closeMenu}
          />
          <div className="fixed inset-x-0 top-[76px] z-[70]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="border-2 border-accent-amber/15 bg-panel shadow-[var(--shadow)] overflow-hidden">
                <div className="max-h-[min(560px,calc(100dvh-96px-env(safe-area-inset-bottom)))] overflow-y-auto no-scrollbar px-5 py-4 pb-[calc(env(safe-area-inset-bottom)+16px)] flex flex-col">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      className="block w-full py-3.5 text-left text-sm font-medium uppercase tracking-wider text-muted hover:text-accent-amber transition-colors border-b border-accent-amber/8"
                      onClick={() => onNav(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}

                  <div className="pt-5 mt-3 space-y-2">
                    <MagneticButton
                      onClick={() => {
                        closeMenu();
                        onTrial();
                      }}
                      variant="primary"
                      className="w-full"
                    >
                      Get Early Access
                    </MagneticButton>
                    {onDemo ? (
                      <MagneticButton
                        onClick={() => {
                          closeMenu();
                          onDemo();
                        }}
                        variant="secondary"
                        className="w-full"
                      >
                        See It In Action
                      </MagneticButton>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
