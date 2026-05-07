"use client";

import { useEffect, useRef } from "react";

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Skip on touch/mobile — no cursor to track
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.innerWidth < 768) return;

    const el = ref.current;
    if (!el) return;

    let currentX = 0.5;
    let currentY = 0.25;
    let targetX = currentX;
    let targetY = currentY;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX / window.innerWidth;
      targetY = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      el.style.setProperty("--mx", String(currentX));
      el.style.setProperty("--my", String(currentY));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{
        background:
          "radial-gradient(600px circle at calc(var(--mx, .5) * 100%) calc(var(--my, .25) * 100%), rgba(245,158,11,.08), transparent 50%), radial-gradient(900px circle at calc(var(--mx, .5) * 100%) calc(var(--my, .25) * 100%), rgba(251,113,133,.05), transparent 55%)",
      }}
    />
  );
}
