import { useEffect, type ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getProject, getProjectShowcasePath, hasRealUrl, portfolio } from "../data/portfolio";
import { useScrollReveal } from "../lib/hooks";
import { SectionLink } from "./ui";
import Footer from "./Footer";

function statusColor(status: string) {
  if (status === "IN PROGRESS") return "var(--accent)";
  if (status === "COMPLETED" || status === "SHIPPED") return "var(--muted)";
  return "var(--accent-soft)";
}

function CaseSection({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <section className="case-section reveal">
      <div className="case-section-label">
        <span className="label label-accent">{index}</span>
        <h2 className="label">{title}</h2>
      </div>
      <div className="case-section-content">{children}</div>
    </section>
  );
}

export default function ProjectPage() {
  const { n } = useParams();
  const project = getProject(n);
  useScrollReveal(true, n);

  useEffect(() => {
    if (project) document.title = `${project.title} — ${portfolio.wordmark}`;
    return () => {
      document.title = `${portfolio.name} · Creative Developer`;
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const details = project.details;
  const showcasePath = getProjectShowcasePath(project.n);
  const projectIndex = portfolio.projects.findIndex((item) => item.n === project.n);
  const previous = portfolio.projects[(projectIndex - 1 + portfolio.projects.length) % portfolio.projects.length];
  const next = portfolio.projects[(projectIndex + 1) % portfolio.projects.length];
  const hasLive = hasRealUrl(details.links.live);
  const hasCode = hasRealUrl(details.links.code);

  return (
    <main className="portfolio-detail case-page">
      <div className="wrap">
        <div className="case-return reveal">
          <SectionLink to="work" className="ulink label" ariaLabel="Back to all projects">
            ← All projects
          </SectionLink>
          <span className="label">CASE STUDY / {project.n}</span>
        </div>

        <header className="case-heading reveal">
          <div className="case-eyebrow label label-accent">
            <span>{project.category}</span><i /><span>{project.year}</span>
          </div>
          <h1 className="case-title display">{project.title}</h1>
          <div className="case-heading-bottom">
            <p className="case-deck lead">{project.description}</p>
            <div className="case-actions">
              {hasLive ? (
                <a href={details.links.live} target="_blank" rel="noreferrer" className="btn btn-primary" data-cursor>
                  Live project <ArrowUpRight className="arrow" />
                </a>
              ) : (
                <Link to={showcasePath} className="btn btn-primary" data-cursor>
                  Project showcase <ArrowUpRight className="arrow" />
                </Link>
              )}
              {hasCode && (
                <a href={details.links.code} target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor>
                  Source code <ArrowUpRight className="arrow" />
                </a>
              )}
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
          <figcaption><span>{project.category}</span><span>PROJECT / {project.n}</span></figcaption>
        </figure>

        <dl className="case-meta-strip page-glass reveal">
          <div><dt>Role</dt><dd>{details.role}</dd></div>
          <div><dt>Timeline</dt><dd>{details.timeline}</dd></div>
          <div><dt>Status</dt><dd style={{ color: statusColor(details.status) }}>{details.status}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
        </dl>

        <div className="case-layout">
          <aside className="case-aside page-glass reveal reveal-left">
            <div className="label label-accent">TECHNOLOGY / {project.tech.length}</div>
            <div className="case-tech-list">
              {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <div className="case-aside-links">
              <div className="label label-accent mb-4">PROJECT LINKS</div>
              {hasLive && <a href={details.links.live} target="_blank" rel="noreferrer" className="ulink">Live project <ArrowUpRight /></a>}
              {hasCode && <a href={details.links.code} target="_blank" rel="noreferrer" className="ulink">Source repository <ArrowUpRight /></a>}
              <Link to={showcasePath} className="ulink">Visual showcase <ArrowUpRight /></Link>
            </div>
          </aside>

          <div className="case-narrative">
            <CaseSection index="01 / BRIEF" title="Overview">
              <div className="case-prose">
                {details.overview.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </CaseSection>

            <CaseSection index="02 / CAPABILITIES" title="Key features">
              <ol className="case-feature-list">
                {details.highlights.map((feature, index) => (
                  <li key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p></li>
                ))}
              </ol>
            </CaseSection>

            <CaseSection index="03 / APPROACH" title="Process">
              <ol className="case-process-list">
                {details.process.map((step) => (
                  <li key={step.phase}>
                    <span className="label label-accent">{step.phase}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </CaseSection>

            <section className="case-challenge reveal">
              <span className="label label-accent">THE CHALLENGE</span>
              <div>
                <h2 className="display">{details.challenge.title}</h2>
                <p>{details.challenge.text}</p>
              </div>
            </section>

            <section className="case-story reveal">
              <div className="case-section-label">
                <span className="label label-accent">04 / IN USE</span>
                <h2 className="label">Project details</h2>
              </div>
              <div className="case-story-grid">
                {details.showcase.work.map((item, index) => (
                  <figure key={item.title} className={`case-story-item case-story-item-${index + 1}`}>
                    <div className="case-story-image page-glass"><img src={item.image} alt={item.title} loading="lazy" decoding="async" /></div>
                    <figcaption>
                      <span className="label label-accent">{item.label}</span>
                      <h3 className="display">{item.title}</h3>
                      <p>{item.text}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="case-gallery reveal">
              <div className="case-section-label">
                <span className="label label-accent">05 / VISUALS</span>
                <h2 className="label">Screenshots</h2>
              </div>
              <div className="case-gallery-placeholder page-glass" aria-label="Project gallery placeholder">
                <span className="label label-accent">PROJECT GALLERY</span>
                <p>Screenshots coming soon</p>
              </div>
            </section>

            <CaseSection index="06 / OUTCOME" title="What it delivered">
              <ul className="case-outcome-list">
                {details.outcome.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
            </CaseSection>
          </div>
        </div>

        <nav className="case-project-nav" aria-label="Project navigation">
          <Link to={`/project/${previous.n}`} className="case-project-neighbor case-project-previous">
            <span className="label">← PREVIOUS / {previous.n}</span>
            <span className="display">{previous.title}</span>
          </Link>
          <Link to={`/project/${next.n}`} className="case-project-neighbor case-project-next">
            <span className="label">NEXT / {next.n} →</span>
            <span className="display">{next.title}</span>
          </Link>
        </nav>
      </div>
      <Footer />
    </main>
  );
}
