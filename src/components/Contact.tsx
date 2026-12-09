import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { ArrowUpRight, Magnetic, SectionLabel } from "./ui";
import Footer from "./Footer";

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 2v8m0 0L4 7m3 3l3-3M2.5 11.5h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Contact() {
  return (
    <>
      {/* RESUME / CTA */}
      <section id="contact" className="section hairline-top relative">
        <div className="wrap">
          <div className="reveal">
            <SectionLabel index="09" label="Let's Connect" right="Resume / CTA" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-5xl mx-auto py-8"
          >
            <span className="label text-xs tracking-widest text-[var(--accent)]">Open to collaborate</span>
            <h2 className="display display-xl mt-6 tracking-tight">
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="accent-word">INTERESTING.</span>
            </h2>
            <p className="muted lead mt-6 max-w-lg mx-auto text-[1.1rem]">
              Have an idea? Let&apos;s turn it into something real.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <Magnetic strength={0.35}>
                <a href={portfolio.resumeUrl} download className="btn btn-primary" data-cursor>
                  Download Resume <DownloadIcon />
                </a>
              </Magnetic>
              <Magnetic strength={0.35}>
                <a href={`mailto:${portfolio.email}`} className="btn btn-ghost" data-cursor>
                  Get in touch <ArrowUpRight className="arrow" />
                </a>
              </Magnetic>
            </div>
          </motion.div>

          {/* CONTACT DETAILS & SOCIALS */}
          <div className="grid gap-12 lg:grid-cols-2 mt-24 md:mt-32 pt-12 border-t border-[var(--border)]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="label mb-4 text-[var(--accent)]">Contact</div>
              <h3 className="display h2 text-3xl sm:text-4xl md:text-5xl text-[var(--text)]">
                Have a project
                <br />
                in mind? <span className="italic-serif accent-word">Let&apos;s talk.</span>
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="glass-surface space-y-10 rounded-xl p-6 sm:p-8"
            >
              <div>
                <div className="label mb-3">Email</div>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="display ulink text-2xl sm:text-3xl text-[var(--text)] hover:text-[var(--accent)]"
                  data-cursor
                >
                  {portfolio.email}
                </a>
              </div>
              <div>
                <div className="label mb-4">Social</div>
                <div className="flex flex-col gap-2">
                  {portfolio.socials
                    .filter((s) => s.href)
                    .map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="ulink flex items-center gap-3 py-2 text-[var(--text)] hover:text-[var(--accent)]"
                        data-cursor
                      >
                        <span className="text-[1.05rem] font-medium">{s.label}</span>
                        <span className="label text-xs text-[var(--muted)]">{s.handle}</span>
                        <ArrowUpRight className="arrow ml-auto w-3.5 h-3.5" />
                      </a>
                    ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
