import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { getCertificate, hasRealUrl, portfolio } from "../data/portfolio";
import { useScrollReveal } from "../lib/hooks";
import { ArrowUpRight, SectionLink } from "./ui";
import Footer from "./Footer";

export default function CertificateDetailPage() {
  const { id } = useParams();
  const cert = getCertificate(id);
  useScrollReveal(true, id);

  useEffect(() => {
    if (cert) {
      document.title = `${cert.name} — Certificate Details — ${portfolio.wordmark}`;
    }
    return () => {
      document.title = `${portfolio.name} · Creative Developer`;
    };
  }, [cert]);

  if (!cert) return <Navigate to="/" replace />;

  const hasPdf = hasRealUrl(cert.pdfUrl);

  return (
    <main className="portfolio-detail certificate-detail">
      <div className="wrap">
        {/* Back link */}
        <div className="reveal">
          <SectionLink to="certificates" className="ulink label" ariaLabel="Back to certificates">
            ← Back to certifications
          </SectionLink>
        </div>

        {/* Header */}
        <header className="reveal mt-10 md:mt-14" style={{ transitionDelay: "80ms" }}>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="label label-accent">
              {cert.category === "technical" ? "01 / TECH" : "02 / CREATIVE"}
            </span>
            <span className="h-px w-8 bg-[var(--border-strong)]" />
            <span className="label">{cert.issuer}</span>
          </div>

          <h1 className="display" style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)", lineHeight: 0.95 }}>
            {cert.name}
          </h1>

          <div className="flex flex-wrap items-center gap-6 mt-7 text-[var(--muted)]">
            <span className="flex items-center gap-2 label">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {cert.date}
            </span>
            <span className="label">{cert.duration}</span>
            <span className="mono text-xs">ID: {cert.id}</span>
          </div>
        </header>

        {/* Certificate Preview Image */}
        <div className="reveal reveal-clip mt-12 md:mt-16 project-media page-glass" style={{ aspectRatio: "16 / 9" }}>
          <img
            src={cert.certificateImage}
            alt={`${cert.name} certificate preview`}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Content */}
        <div className="grid gap-14 lg:gap-20 lg:grid-cols-[0.8fr_1.4fr] mt-16 md:mt-24">
          {/* Sticky Sidebar */}
          <aside className="reveal reveal-left certificate-aside page-glass self-start space-y-9 lg:sticky lg:top-28">
            <div>
              <div className="label mb-2">Issued By</div>
              <div style={{ fontSize: "1.05rem" }}>{cert.issuer}</div>
            </div>
            <div>
              <div className="label mb-2">Completion Date</div>
              <div style={{ fontSize: "1.05rem" }}>{cert.date}</div>
            </div>
            <div>
              <div className="label mb-2">Duration</div>
              <div style={{ fontSize: "1.05rem" }}>{cert.duration}</div>
            </div>
            <div>
              <div className="label mb-2">Credential ID</div>
              <div className="mono" style={{ fontSize: "0.95rem" }}>{cert.id}</div>
            </div>
            <div className="pt-7 border-t border-[var(--border)]">
              <div className="label mb-3">Certificate PDF</div>
              {hasPdf ? (
                <a href={cert.pdfUrl} download className="btn btn-primary" data-cursor>
                  Download PDF <ArrowUpRight className="arrow" />
                </a>
              ) : (
                <div className="label muted">PDF not yet available</div>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="space-y-16 md:space-y-20">
            {/* Description */}
            <div className="reveal">
              <div className="label mb-5">Course Overview</div>
              <p className="lead" style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.45rem)" }}>
                {cert.description}
              </p>
            </div>

            {/* Modules */}
            <div className="reveal">
              <div className="label mb-6">Curriculum & Modules</div>
              <div className="border-t border-[var(--border)]">
                {cert.modules.map((module, k) => (
                  <div
                    key={k}
                    className="flex items-baseline gap-5 py-4 border-b border-[var(--border)]"
                  >
                    <span className="label label-accent" style={{ fontSize: "0.68rem" }}>
                      {String(k + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: "1.05rem" }}>{module}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="reveal">
              <div className="label mb-5">Skills Acquired</div>
              <div className="flex flex-wrap gap-2.5">
                {cert.skills.map((skill) => (
                  <span key={skill} className="chip !py-2.5 !px-4 text-[0.9rem]" data-cursor>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Verify Link */}
            {hasRealUrl(cert.link) && (
              <div className="reveal">
                <div
                  className="page-glass border border-[var(--border)] rounded-md p-7 md:p-9"
                >
                  <div className="label label-accent mb-4">Verify Credential</div>
                  <p className="muted mt-2 mb-6" style={{ fontSize: "1rem" }}>
                    This certificate can be verified online through the official credential registry.
                  </p>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                    data-cursor
                  >
                    Verify online <ArrowUpRight className="arrow" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Next Certificate */}
        <div className="mt-20 md:mt-28 pt-8 border-t border-[var(--border)]">
          <SectionLink to="certificates" className="reveal ulink label">
            ← Back to all certifications
          </SectionLink>
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <Footer />
      </div>
    </main>
  );
}
