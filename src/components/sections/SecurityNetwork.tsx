"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type Node = { x: number; y: number; vx: number; vy: number };

export function SecurityNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const c = canvasRef.current;
    const section = sectionRef.current;
    if (!c || !section) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    // Fewer nodes on mobile for better performance
    const isMobile = window.innerWidth < 768;

    if (nodesRef.current.length === 0) {
      const out: Node[] = [];
      const count = isMobile
        ? Math.min(18, Math.max(12, Math.floor(window.innerWidth / 48)))
        : Math.min(34, Math.max(22, Math.floor(window.innerWidth / 48)));
      for (let i = 0; i < count; i++) {
        out.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
        });
      }
      nodesRef.current = out;
    }

    const resize = () => {
      const dpr = isMobile ? 1 : Math.min(2, window.devicePixelRatio || 1);
      const rect = c.getBoundingClientRect();
      c.width = Math.floor(rect.width * dpr);
      c.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Only animate when section is visible
    let isVisible = false;
    let running = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !running) {
          running = true;
          last = performance.now();
          rafId = requestAnimationFrame(tick);
        } else if (!isVisible && running) {
          running = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "100px" }
    );
    observer.observe(section);

    let rafId = 0;
    let last = performance.now();
    let lastDraw = last;
    const minFrameMs = isMobile ? 66 : 33;
    const tick = (now: number) => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);

      // Skip rendering when not visible
      if (!isVisible) return;

      if (now - lastDraw < minFrameMs) return;
      lastDraw = now;

      const dt = Math.min(32, now - last);
      last = now;
      const w = c.clientWidth;
      const h = c.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const nodes = nodesRef.current;

      const step = dt / 1000;
      for (const n of nodes) {
        n.x += n.vx * step;
        n.y += n.vy * step;
        if (n.x < 0) n.x = 1;
        if (n.x > 1) n.x = 0;
        if (n.y < 0) n.y = 1;
        if (n.y > 1) n.y = 0;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          const maxD = 0.2;
          if (d < maxD) {
            const alpha = (1 - d / maxD) * 0.18;
            const x1 = a.x * w;
            const y1 = a.y * h;
            const x2 = b.x * w;
            const y2 = b.y * h;

            const grad = ctx.createLinearGradient(x1, y1, x2, y2);
            grad.addColorStop(0, `rgba(245,158,11,${alpha})`);
            grad.addColorStop(1, `rgba(251,113,133,${alpha})`);

            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const x = n.x * w;
        const y = n.y * h;
        ctx.beginPath();
        ctx.fillStyle = "rgba(245,158,11,.55)";
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    // Kick off if initially visible; otherwise the observer callback will start it.
    {
      const rect = section.getBoundingClientRect();
      const margin = 100;
      const initiallyVisible =
        rect.bottom >= -margin &&
        rect.top <= (window.innerHeight || 0) + margin;
      isVisible = initiallyVisible;
      if (initiallyVisible && !running) {
        running = true;
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="security" ref={sectionRef} className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="relative overflow-hidden rounded-lg border-2 border-accent-amber/15 bg-panel">
          <div className="absolute inset-0">
            <canvas ref={canvasRef} className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg/50" />
          </div>

          <div className="relative grid gap-10 p-8 md:grid-cols-[1.05fr_.95fr] md:p-12">
            <div>
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
                Security / Trust
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold tracking-tight">
                Future-proof trust,<br />
                <span className="text-muted">baked in.</span>
              </h2>
              <p className="mt-3 max-w-xl text-muted leading-relaxed">
                A live network that never sleeps: visualizing integrity, access,
                and uptime — the foundations of every serious platform.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                ["Bank-grade encryption", "at rest + in transit"],
                ["Global cloud infrastructure", "multi-region ready"],
                ["Role-based permissions", "least-privilege by default"],
                ["99.99% uptime", "SLO-focused reliability"],
              ].map(([t, s], i) => (
                <div
                  key={t}
                  className={cn(
                    "rounded-lg border-2 border-accent-amber/10 p-5",
                    "bg-bg/50 md:backdrop-blur-sm hover:border-accent-amber/25 transition-colors"
                  )}
                  style={{ borderLeftWidth: "3px", borderLeftColor: "var(--amber)" }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold">{t}</div>
                      <div className="mt-1 text-sm text-muted">{s}</div>
                    </div>
                    <div className="shrink-0 rounded-md border border-accent-amber/15 bg-accent-amber/5 px-3 py-1.5 text-xs font-mono text-muted">
                      0{i + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
