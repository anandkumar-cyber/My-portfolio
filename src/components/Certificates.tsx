import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { ArrowUpRight, SectionLabel } from "./ui";

interface CertificateItem {
  n: string;
  name: string;
  issuer: string;
  date: string;
  id: string;
  link: string;
}

function CertificateRow({ cert, index }: { cert: CertificateItem; index: number }) {
  const isRealLink = cert.link && cert.link !== "#";
  const num = String(index + 1).padStart(2, "0");

  return (
    <div className="group relative border-b border-[var(--border)] py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 hover:pl-2">
      {/* Glow highlight bar */}
      <div className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent)] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

      {/* Title & Metadata */}
      <div className="flex gap-4 items-start">
        <span className="label label-accent mt-1 text-[0.72rem] font-mono">{num}</span>
        <div>
          <h4 className="display text-lg sm:text-xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-300">
            {cert.name}
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-[var(--muted)]">
            <span className="font-medium text-[var(--text)]">{cert.issuer}</span>
            <span className="text-[var(--border-strong)]">•</span>
            <span className="mono text-xs text-[var(--muted)]">{cert.id}</span>
          </div>
        </div>
      </div>

      {/* Date & Action Links */}
      <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0">
        <span className="mono text-sm text-[var(--muted)]">{cert.date}</span>
        <div className="flex items-center gap-4">
          <Link
            to={`/certificate/${cert.n}`}
            className="ulink label text-xs gap-1.5 text-[var(--accent)] font-semibold"
            data-cursor
          >
            View Details <ArrowUpRight className="arrow" />
          </Link>
          {isRealLink ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="ulink label text-xs gap-1.5"
              data-cursor
            >
              Verify <ArrowUpRight className="arrow" />
            </a>
          ) : (
            <span className="label muted text-xs opacity-60">PDF attached</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certificates() {
  const certs = portfolio.certificates;
  const [techOpen, setTechOpen] = useState(true);
  const [creativeOpen, setCreativeOpen] = useState(true);

  return (
    <section id="certificates" className="section hairline-top relative">
      <div className="wrap">
        <div className="reveal">
          <SectionLabel index="08" label="Certifications" right="Credentials" />
        </div>

        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2">
          {/* TECHNICAL CERTIFICATIONS PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-surface group/panel rounded-xl p-6 sm:p-8"
          >
            <button
              onClick={() => setTechOpen((prev) => !prev)}
              className="w-full text-left focus:outline-none cursor-pointer"
              data-cursor="expand"
              aria-expanded={techOpen}
              aria-controls="tech-certs-list"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <span className="label label-accent font-mono">01 / TECH</span>
                  <span className="h-px w-6 bg-[var(--border-strong)]" />
                  <span className="display text-xl sm:text-2xl text-[var(--text)] group-hover/panel:text-[var(--accent)] transition-colors duration-300">
                    Technical Credentials
                  </span>
                </div>
                <span className="label text-xs opacity-70 group-hover/panel:text-[var(--accent)] transition-colors font-mono">
                  {techOpen ? "[-] Collapse" : "[+] Expand"}
                </span>
              </div>
              <p className="muted text-[0.95rem] leading-relaxed pb-5 border-b border-[var(--border)]">
                Specialized systems, engineering principles, and cloud architectures.
              </p>
            </button>

            {/* Smooth transition container */}
            <div
              id="tech-certs-list"
              className={`transition-all duration-500 overflow-hidden ${
                techOpen ? "max-h-[800px] opacity-100 pt-2" : "max-h-0 opacity-0"
              }`}
            >
              {certs.technical.map((c, i) => (
                <CertificateRow key={c.name} cert={c} index={i} />
              ))}
            </div>
          </motion.div>

          {/* CREATIVE CERTIFICATIONS PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-surface group/panel rounded-xl p-6 sm:p-8"
          >
            <button
              onClick={() => setCreativeOpen((prev) => !prev)}
              className="w-full text-left focus:outline-none cursor-pointer"
              data-cursor="expand"
              aria-expanded={creativeOpen}
              aria-controls="creative-certs-list"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <span className="label label-accent font-mono">02 / ART</span>
                  <span className="h-px w-6 bg-[var(--border-strong)]" />
                  <span className="display text-xl sm:text-2xl text-[var(--text)] group-hover/panel:text-[var(--accent)] transition-colors duration-300">
                    Creative Credentials
                  </span>
                </div>
                <span className="label text-xs opacity-70 group-hover/panel:text-[var(--accent)] transition-colors font-mono">
                  {creativeOpen ? "[-] Collapse" : "[+] Expand"}
                </span>
              </div>
              <p className="muted text-[0.95rem] leading-relaxed pb-5 border-b border-[var(--border)]">
                Interaction frameworks, cinematic motion theory, design systems, and digital art disciplines.
              </p>
            </button>

            <div
              id="creative-certs-list"
              className={`transition-all duration-500 overflow-hidden ${
                creativeOpen ? "max-h-[800px] opacity-100 pt-2" : "max-h-0 opacity-0"
              }`}
            >
              {certs.creative.map((c, i) => (
                <CertificateRow key={c.name} cert={c} index={i} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Configurable note panel */}
        <div
          className="reveal mt-12 border border-[var(--border)] border-dashed rounded-xl p-6 text-center max-w-4xl mx-auto bg-[var(--surface)]/40 backdrop-blur-sm"
        >
          <div className="label label-accent mb-2">Configure Credentials</div>
          <p className="muted max-w-xl mx-auto text-[0.92rem] leading-relaxed">
            You can verify certificates directly or link them to localized PDFs inside the public directory. Customize this array inside <code className="mono text-[var(--text)] font-semibold">portfolio.ts</code> under <code className="mono text-[var(--text)] font-semibold">certificates</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
