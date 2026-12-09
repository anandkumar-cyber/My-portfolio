import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Project } from "../data/portfolio";
import { getProjectShowcasePath, hasRealUrl, portfolio } from "../data/portfolio";
import { ArrowUpRight, SectionLabel } from "./ui";
import { CardSpotlight } from "./ui/card-spotlight";

function VisitSiteLink({ project }: { project: Project }) {
  const live = project.details.links.live || project.link;
  if (hasRealUrl(live)) {
    return (
      <a href={live} target="_blank" rel="noreferrer" className="ulink muted label text-xs" data-cursor>
        Visit site ↗
      </a>
    );
  }
  return (
    <Link to={getProjectShowcasePath(project.n)} className="ulink muted label text-xs" data-cursor>
      Visit site <ArrowUpRight className="arrow" />
    </Link>
  );
}

function Media({ project, ratio }: { project: Project; ratio: string }) {
  return (
    <Link
      to={`/project/${project.n}`}
      className="project-media group block relative rounded-xl overflow-hidden shadow-2xl"
      style={{ aspectRatio: ratio }}
      aria-label={`${project.title} — view case study`}
      data-cursor
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="overlay" />
      <span
        className="absolute top-4 left-4 label backdrop-blur-md border border-white/10"
        style={{ background: "rgba(5,7,10,0.65)", padding: "0.35rem 0.75rem", borderRadius: 6 }}
      >
        {project.n} / {project.category}
      </span>
      <span className="absolute bottom-4 right-4 flex items-center gap-1.5 label text-xs translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 bg-[var(--accent)] text-[var(--accent-ink)] font-semibold px-3 py-1.5 rounded-md shadow-lg">
        View case study <ArrowUpRight />
      </span>
    </Link>
  );
}

function Content({ project }: { project: Project }) {
  return (
    <div className="flex flex-col justify-center h-full">
      <div className="flex items-center gap-3 mb-4">
        <span className="label label-accent font-semibold">{project.n}</span>
        <span className="h-px w-6 bg-[var(--border-strong)]" />
        <span className="label">{project.year}</span>
      </div>
      <h3 className="display text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-[var(--text)]">
        {project.title}
      </h3>
      <p className="muted mt-4 max-w-md text-[1rem] leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mt-6">
        {project.tech.map((t) => (
          <span key={t} className="tag font-mono text-xs">{t}</span>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-6 mt-8">
        <Link to={`/project/${project.n}`} className="ulink label-accent font-semibold text-xs" data-cursor>
          View case study <ArrowUpRight className="arrow" />
        </Link>
        <VisitSiteLink project={project} />
      </div>
    </div>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  if (project.layout === "full") {
    return (
      <CardSpotlight className="p-5 sm:p-7">
        <Media project={project} ratio="16 / 8" />
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center mt-6 pt-6 border-t border-[var(--border)]">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="display text-2xl sm:text-3xl lg:text-4xl text-[var(--text)]">
                {project.title}
              </h3>
              <span className="label">{project.year}</span>
            </div>
            <p className="muted mt-3 max-w-2xl text-[1rem] leading-relaxed">
              {project.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {project.tech.map((t) => (
              <span key={t} className="tag font-mono text-xs">{t}</span>
            ))}
          </div>
        </div>
      </CardSpotlight>
    );
  }

  if (project.layout === "image-heavy") {
    return (
      <CardSpotlight className="p-5 sm:p-7">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
          <Media project={project} ratio="4 / 3" />
          <Content project={project} />
        </div>
      </CardSpotlight>
    );
  }

  const reversed = project.layout === "split-left";
  return (
    <CardSpotlight className="p-5 sm:p-7">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div style={{ order: reversed ? 2 : 1 }}>
          <Media project={project} ratio="16 / 11" />
        </div>
        <div style={{ order: reversed ? 1 : 2 }}>
          <Content project={project} />
        </div>
      </div>
    </CardSpotlight>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section hairline-top relative">
      <div className="wrap">
        <div className="reveal">
          <SectionLabel index="05" label="Selected Work" right={`0${portfolio.projects.length} Projects`} />
        </div>

        <div className="space-y-12 sm:space-y-16">
          {portfolio.projects.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectBlock project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
