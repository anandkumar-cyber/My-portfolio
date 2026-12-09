import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getCapability, portfolio } from "../data/portfolio";
import { useScrollReveal } from "../lib/hooks";
import { ArrowUpRight, SectionLink } from "./ui";
import Footer from "./Footer";

export default function CapabilitiesPage() {
  const { n } = useParams();
  const capability = getCapability(n);
  useScrollReveal(true, n);

  useEffect(() => {
    if (capability) {
      document.title = `${capability.title} — Expertise — ${portfolio.wordmark}`;
    }
    return () => {
      document.title = `${portfolio.name} · Creative Developer`;
    };
  }, [capability]);

  if (!capability) return <Navigate to="/" replace />;

  const index = portfolio.capabilities.findIndex((c) => c.n === capability.n);
  const next = portfolio.capabilities[(index + 1) % portfolio.capabilities.length];

  return (
    <main className="portfolio-detail capability-detail">
      <div className="wrap">
        {/* top navigation / back */}
        <div className="reveal flex flex-wrap items-center justify-between gap-4">
          <SectionLink to="expertise" className="ulink label" ariaLabel="Back to all expertise">
            ← Back to expertise
          </SectionLink>
          <Link to="/" className="ulink label" data-cursor>
            Back home
          </Link>
        </div>

        {/* header */}
        <header className="reveal mt-10 md:mt-14" style={{ transitionDelay: "80ms" }}>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="label label-accent">EXPERTISE / {capability.n}</span>
            <span className="h-px w-8 bg-[var(--border-strong)]" />
            <span className="label">CORE EXPERTISE</span>
          </div>

          <h1 className="display" style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)", lineHeight: 0.95 }}>
            {capability.title}
          </h1>

          <p className="lead muted mt-7 max-w-4xl" style={{ fontSize: "clamp(1.15rem, 2vw, 1.55rem)", lineHeight: 1.5 }}>
            {capability.longDesc}
          </p>
        </header>

        {/* sub-skills tags */}
        <section className="reveal mt-12 md:mt-16">
          <div className="label mb-4">Core Skills & Systems</div>
          <div className="flex flex-wrap gap-2.5">
            {capability.subSkills.map((skill) => (
              <span key={skill} className="chip !py-2.5 !px-4 text-[0.9rem]" data-cursor>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* methodologies grid */}
        <section className="mt-20 md:mt-28">
          <div className="reveal flex items-center justify-between mb-8">
            <div className="label">Methodology & Execution</div>
            <div className="label muted">How I deliver quality</div>
          </div>

          <div className="grid gap-px bg-[var(--border)] border border-[var(--border)] rounded-md overflow-hidden md:grid-cols-2">
            {capability.methodologies.map((m, i) => (
              <div
                key={m.name}
                className="reveal page-glass capability-methodology p-6 md:p-8 flex flex-col justify-between min-h-[180px]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div>
                  <div className="label label-accent mb-3">0{i + 1} / {m.name}</div>
                  <p className="muted" style={{ fontSize: "1rem", lineHeight: 1.5 }}>
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* related work / projects section (editable placeholder) */}
        <section className="mt-20 md:mt-28">
          <div className="reveal flex items-center justify-between mb-8">
            <div className="label">Featured Projects & Work</div>
            <span className="label muted">Add your own projects later</span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {capability.relatedWork.map((work, i) => (
              <article
                key={work.title}
                className="reveal page-glass capability-related-work border border-[var(--border)] rounded-md overflow-hidden hover:border-[var(--accent)] transition-all duration-500"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <Link to={work.link} className="project-media block" style={{ aspectRatio: "16 / 10" }} data-cursor>
                  <img src={work.image} alt={work.title} loading="lazy" decoding="async" />
                  <span className="overlay" />
                  <span className="absolute bottom-4 right-4 flex items-center gap-1.5 label translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    Open Project <ArrowUpRight />
                  </span>
                </Link>

                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="label label-accent">{work.role}</span>
                    <span className="label">SELECTED WORK</span>
                  </div>
                  <h3 className="display" style={{ fontSize: "1.8rem", lineHeight: 1.05 }}>
                    {work.title}
                  </h3>
                  <p className="muted mt-4 text-[0.98rem] leading-relaxed">
                    {work.desc}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[var(--border)]">
                    <Link to={work.link} className="ulink label text-[0.8rem] gap-1.5" data-cursor>
                      Read full case study <ArrowUpRight className="arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* customizable instruction panel */}
          <div
            className="reveal mt-8 border border-[var(--border)] border-dashed rounded-md p-6 text-center"
            style={{ background: "rgba(17,17,17,0.3)" }}
          >
            <div className="label label-accent mb-2">Adding your own work</div>
            <p className="muted max-w-xl mx-auto" style={{ fontSize: "0.9rem" }}>
              To show your own work here later, simply edit the <code className="mono text-[var(--text)]">capabilities[...].relatedWork</code> array in <code className="mono text-[var(--text)]">portfolio.ts</code>. You can reference screenshots, write-ups, or external link pages.
            </p>
          </div>
        </section>

        {/* next capability */}
        <Link
          to={`/capabilities/${next.n}`}
          className="reveal group block mt-20 md:mt-28 pt-8 border-t border-[var(--border)]"
          data-cursor
        >
          <div className="flex items-center justify-between">
            <span className="label">Next area of expertise</span>
            <span className="label group-hover:text-[var(--accent)] transition-colors duration-300">
              EXPERTISE / {next.n} →
            </span>
          </div>
          <div
            className="display mt-4 group-hover:text-[var(--accent)] transition-colors duration-500"
            style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)", lineHeight: 1 }}
          >
            {next.title}
          </div>
        </Link>
      </div>

      <div className="mt-20 md:mt-28">
        <Footer />
      </div>
    </main>
  );
}
