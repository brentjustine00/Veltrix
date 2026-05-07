"use client";

import { useEffect, useRef, useState } from "react";

const lines = [
  { prefix: "ops", text: "pipeline.velocity = 1.8× ↑" },
  { prefix: "rev", text: "mrr.current = $182,400" },
  { prefix: "auto", text: "flows.active = 47 / 47 healthy" },
  { prefix: "risk", text: "anomaly.score = 0.06 [stable]" },
  { prefix: "team", text: "active.users = 320 now online" },
  { prefix: "sync", text: "crm.sync = bi-directional ✓" },
  { prefix: "nps", text: "score.latest = 62 (+4 mom)" },
  { prefix: "uptime", text: "slo.current = 99.99% ████████" },
];

export function HeroTerminal() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [visibleLines, setVisibleLines] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const stateRef = useRef({ lineIdx: 0, charIdx: 0 });
  const rafRef = useRef(0);
  const lastRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let mounted = true;
    let running = false;

    const isMobile =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    // Slightly lower update rate on mobile to reduce main-thread cost.
    const minFrameMs = isMobile ? 64 : 42;

    const tick = (now: number) => {
      if (!mounted || !running) return;
      rafRef.current = requestAnimationFrame(tick);

      if (now - lastRef.current < minFrameMs) return;
      lastRef.current = now;

      const s = stateRef.current;
      const currentLine = lines[s.lineIdx];
      const fullText = `${currentLine.prefix}::${currentLine.text}`;

      if (s.charIdx < fullText.length) {
        s.charIdx++;
        setCharIndex(s.charIdx);
      } else {
        s.lineIdx++;
        s.charIdx = 0;
        if (s.lineIdx >= lines.length) {
          s.lineIdx = 0;
          setVisibleLines(0);
          setCharIndex(0);
        } else {
          setVisibleLines(s.lineIdx);
          setCharIndex(0);
        }
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = Boolean(entry?.isIntersecting);
        if (next && !running) {
          running = true;
          lastRef.current = performance.now();
          rafRef.current = requestAnimationFrame(tick);
        } else if (!next && running) {
          running = false;
          cancelAnimationFrame(rafRef.current);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(root);

    return () => {
      mounted = false;
      running = false;
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="w-full rounded-lg bg-[#0a0908] border-2 border-accent-amber/20 overflow-hidden shadow-[0_0_60px_rgba(245,158,11,0.08)] contain-content"
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-accent-amber/10 bg-[#0f0d0a]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-amber/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-orange/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-rose/30" />
        </div>
        <div className="text-[10px] font-mono tracking-wider text-muted uppercase">
          veltrix://live-ops
        </div>
      </div>

      <div className="p-4 font-mono text-xs sm:text-sm leading-relaxed space-y-1 min-h-[240px] sm:min-h-[280px]">
        {lines.map((line, i) => {
          if (i > visibleLines) return null;
          const fullText = `${line.prefix}::${line.text}`;
          const isCurrentLine = i === visibleLines;
          const displayText = isCurrentLine
            ? fullText.slice(0, charIndex)
            : fullText;

          return (
            <div key={i} className="flex items-start gap-2">
              <span className="text-accent-amber/50 select-none shrink-0">▸</span>
              <span>
                <span className="text-accent-amber">{line.prefix}</span>
                <span className="text-muted">::</span>
                <span className="text-text/90">
                  {isCurrentLine
                    ? displayText.slice(line.prefix.length + 2)
                    : fullText.slice(line.prefix.length + 2)}
                </span>
                {isCurrentLine && (
                  <span className="inline-block w-2 h-4 bg-accent-amber/80 ml-0.5 pulse-amber align-middle" />
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

