"use client";

import { ReactNode, useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { cn } from "@/lib/cn";

export function Modal({
  open,
  title,
  children,
  onClose,
  className,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          className="fixed inset-0 z-[60] flex items-stretch justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            aria-label="Close modal"
            className="absolute inset-0 bg-black/70 md:backdrop-blur-sm"
            onClick={onClose}
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              "relative w-full max-w-md overflow-y-auto bg-panel border-l-2 border-accent-amber/30",
              "shadow-[-20px_0_80px_rgba(0,0,0,0.5)]",
              className
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <div className="h-1 w-full bg-gradient-to-r from-accent-amber via-accent-orange to-accent-rose" />

            <div className="flex items-center justify-between px-6 pt-6">
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
                {title}
              </div>
              <button
                onClick={onClose}
                className="rounded-lg border border-accent-amber/20 px-3 py-1.5 text-xs text-muted hover:text-text hover:border-accent-amber/50 transition-colors"
              >
                ESC
              </button>
            </div>
            <div className="px-6 pb-8 pt-6">{children}</div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
