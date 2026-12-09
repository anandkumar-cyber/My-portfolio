import { portfolio } from "../data/portfolio";
import { ArrowUpRight, SectionLink } from "./ui";

export default function Footer() {
  return (
    <footer className="hairline-top relative bg-[var(--surface)]/50 backdrop-blur-sm">
      <div className="wrap py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div>
            <div className="display text-4xl sm:text-6xl md:text-8xl text-[var(--text)] tracking-tight">
              {portfolio.wordmark}
            </div>
            <div className="label mt-3 font-mono text-[0.72rem] text-[var(--accent)]">{portfolio.roleLine}</div>
          </div>
          <div className="flex flex-col gap-2">
            {portfolio.socials
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ulink flex items-center gap-2 justify-end text-[var(--muted)] hover:text-[var(--text)]"
                  data-cursor
                >
                  <span className="label text-xs">{s.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-14 pt-6 border-t border-[var(--border)] text-xs text-[var(--muted)]">
          <span className="label font-mono">© 2026 {portfolio.name}. All rights reserved.</span>
          <span className="label font-mono">{portfolio.location}</span>
          <SectionLink to="top" className="ulink label text-[var(--accent)]" ariaLabel="Back to top" data-cursor>
            Back to top ↑
          </SectionLink>
        </div>
      </div>
    </footer>
  );
}
