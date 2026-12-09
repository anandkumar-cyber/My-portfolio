import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getProject, getProjectShowcasePath, hasRealUrl, portfolio } from "../data/portfolio";
import { useScrollReveal } from "../lib/hooks";
import Footer from "./Footer";

export default function ProjectShowcasePage() {
  const { n } = useParams();
  const project = getProject(n);
  useScrollReveal(true, n);

  useEffect(() => {
    if (project) document.title = `${project.title} — Showcase — ${portfolio.wordmark}`;
    return () => {
      document.title = `${portfolio.name} · Creative Developer`;
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const details = project.details;
  const showcase = details.showcase;
  const hasLive = hasRealUrl(details.links.live);
  const hasCode = hasRealUrl(details.links.code);
  const index = portfolio.projects.findIndex((item) => item.n === project.n);
  const next = portfolio.projects[(index + 1) % portfolio.projects.length];

  return (
    <main className="portfolio-detail showcase-page">
      <div className="wrap">
        <div className="case-return reveal">
          <Link to={`/project/${project.n}`} className="ulink label">← Case study</Link>
          <Link to="/" className="ulink label">Back home</Link>
        </div>

        <header className="case-heading reveal">
          <div className="case-eyebrow label label-accent">
            <span>PROJECT SHOWCASE / {project.n}</span><i /><span>{project.category}</span>
          </div>
          <h1 className="case-title display">{project.title}</h1>
          <div className="case-heading-bottom">
            <p className="case-deck lead">{showcase.intro}</p>
            <div className="case-actions">
              {hasLive && (
                <a href={details.links.live} target="_blank" rel="noreferrer" className="btn btn-primary" data-cursor>
                  Open live project <ArrowUpRight className="arrow" />
                </a>
              )}
              {hasCode && (
                <a href={details.links.code} target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor>
                  Source code <ArrowUpRight className="arrow" />
                </a>
              )}
              <span className="label">{hasLive ? "LIVE PROJECT" : "INTERNAL SHOWCASE"}</span>
            </div>
          </div>
        </header>

        <figure className="case-cover reveal reveal-clip">
          <img
            src={project.image}
            alt={`${project.title} project visual`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <figcaption><span>{project.title}</span><span>VISUAL / {project.n}</span></figcaption>
        </figure>

        <section className="showcase-context page-glass reveal">
          <span className="label label-accent">PROJECT CONTEXT</span>
          <p>{showcase.note}</p>
        </section>

        <section className="showcase-facts page-glass reveal">
          <div className="case-section-label">
            <span className="label label-accent">SNAPSHOT</span>
            <h2 className="label">Project details</h2>
          </div>
          <dl>
            {showcase.facts.map((fact, index) => (
              <div key={fact.label}>
                <dt><span>0{index + 1}</span>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="showcase-work">
          <div className="case-section-label reveal">
            <span className="label label-accent">01 / WALKTHROUGH</span>
            <h2 className="label">Project details</h2>
          </div>
          <div className="showcase-work-list">
            {showcase.work.map((item, index) => (
              <article key={item.title} className={`showcase-work-item reveal showcase-work-item-${index + 1}`}>
                <figure>
                  <div className="showcase-work-image page-glass"><img src={item.image} alt={item.title} loading="lazy" decoding="async" /></div>
                  <figcaption><span className="label">{item.label}</span><span>0{index + 1}</span></figcaption>
                </figure>
                <div className="showcase-work-copy">
                  <h3 className="display">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="case-gallery reveal">
          <div className="case-section-label">
            <span className="label label-accent">02 / PROJECT GALLERY</span>
            <h2 className="label">Screenshots</h2>
          </div>
          <div className="case-gallery-placeholder page-glass" aria-label="Project gallery placeholder">
            <span className="label label-accent">PROJECT GALLERY</span>
            <p>Screenshots coming soon</p>
          </div>
        </section>

        <section className="showcase-directions reveal">
          <div className="case-section-label">
            <span className="label label-accent">03 / FURTHER DIRECTIONS</span>
            <h2 className="label">Next directions</h2>
          </div>
          <ol>
            {showcase.future.map((item, index) => (
              <li key={item}><span className="label label-accent">0{index + 1}</span><p>{item}</p></li>
            ))}
          </ol>
        </section>

        <nav className="case-project-nav" aria-label="Project navigation">
          <Link to={`/project/${project.n}`} className="case-project-neighbor case-project-previous">
            <span className="label">← CASE STUDY / {project.n}</span>
            <span className="display">Read the project story</span>
          </Link>
          <Link to={getProjectShowcasePath(next.n)} className="case-project-neighbor case-project-next">
            <span className="label">NEXT SHOWCASE / {next.n} →</span>
            <span className="display">{next.title}</span>
          </Link>
        </nav>
      </div>
      <Footer />
    </main>
  );
}
