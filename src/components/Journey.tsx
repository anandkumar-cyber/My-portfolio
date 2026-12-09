import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { SectionLabel } from "./ui";

export default function Journey() {
  return (
    <section id="journey" className="section hairline-top relative">
      <div className="wrap">
        {/* JOURNEY HEADER */}
        <div className="reveal">
          <SectionLabel index="07" label="Journey" right="Timeline" />
        </div>

        {/* GLOWING BEAM TIMELINE */}
        <div className="max-w-4xl relative pl-6 sm:pl-8 border-l border-[var(--border-strong)] ml-2 sm:ml-4 space-y-12">
          {portfolio.journey.map((j, i) => (
            <motion.div
              key={j.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Connected Pulse Dot on Timeline */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--surface)] border-2 border-[var(--accent)] group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(0,242,254,0.4)]" />

              <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-3 sm:gap-6 items-baseline">
                <div className="flex items-baseline gap-3">
                  <span className="display text-3xl sm:text-4xl text-[var(--accent)] font-bold">
                    {j.year}
                  </span>
                  <span className="label font-mono text-xs text-[var(--muted)]">{j.kind}</span>
                </div>
                <p className="glass-surface p-4 sm:p-5 text-[var(--text)] text-[1.02rem] leading-relaxed">
                  {j.text}
                </p>
              </div>
            </motion.div>
          ))}

          <p className="label mt-8 text-xs text-[var(--faint)]" style={{ opacity: 0.7 }}>
          
          </p>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="mt-28 md:mt-36">
          <div className="reveal flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <span className="label label-accent">08</span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="label font-semibold text-[var(--text)]">What People Say</span>
            </div>
            <span className="label hidden sm:block text-[var(--muted)]">Reviews</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {portfolio.testimonials.map((t, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface relative rounded-xl p-8 sm:p-9 flex flex-col justify-between gap-8 hover:border-[var(--accent)]/40 transition-colors duration-400"
              >
                <blockquote className="quote m-0 text-xl sm:text-2xl text-[var(--text)] font-normal leading-snug">
                  <span className="accent-word font-bold mr-1">“</span>
                  {t.quote}
                  <span className="accent-word font-bold ml-1">”</span>
                </blockquote>
                <figcaption className="flex items-center gap-3.5 pt-6 border-t border-[var(--border)]">
                  <span className="inline-flex h-10 w-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] items-center justify-center label text-sm font-bold text-[var(--accent)]">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <span className="block text-[0.98rem] font-semibold text-[var(--text)]">{t.name}</span>
                    <span className="label text-[0.68rem] text-[var(--muted)]">{t.role}</span>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
