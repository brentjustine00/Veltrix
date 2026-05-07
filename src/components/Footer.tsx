import { cn } from "@/lib/cn";

const links = {
  Platform: [
    { label: "Features", href: "#platform" },
    { label: "Automation", href: "#solutions" },
    { label: "Analytics", href: "#platform" },
    { label: "Security", href: "#security" },
  ],
  Resources: [
    { label: "Docs", href: "#resources" },
    { label: "Blog", href: "#resources" },
    { label: "API", href: "#resources" },
    { label: "Help Center", href: "#contact" },
  ],
  Social: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "X", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
  ],
} as const;

export function Footer() {
  return (
    <footer className="relative">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6">
        {/* Amber separator */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-amber/30 to-transparent mb-10" />

        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center">
                <span className="h-3 w-3 rotate-45 bg-accent-amber" />
              </span>
              <div className="text-sm font-display font-bold tracking-[0.2em] uppercase">
                VELTRIX
              </div>
            </div>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              The operations engine for modern businesses that refuse to scale with chaos.
            </p>
          </div>

          {Object.entries(links).map(([k, arr]) => (
            <div key={k}>
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-accent-amber">
                {k}
              </div>
              <div className="mt-4 grid gap-2.5">
                {arr.map((t) => (
                  <a
                    key={t.label}
                    href={t.href}
                    target={t.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      t.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={cn(
                      "text-sm text-muted hover:text-accent-amber transition-colors",
                      "w-fit"
                    )}
                  >
                    {t.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-accent-amber/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-muted">© 2026 VELTRIX AI</div>
          <a
            href="#"
            className="text-xs text-muted hover:text-accent-amber transition-colors flex items-center gap-2"
          >
            <span className="h-1 w-1 rounded-full bg-accent-amber" />
            Demo created by Nexosyn
          </a>
        </div>
      </div>
    </footer>
  );
}
