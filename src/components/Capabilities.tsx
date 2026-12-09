import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { SectionLabel, ArrowUpRight, Magnetic } from "./ui";

export default function Capabilities() {
  const [active, setActive] = useState<{ name: string; desc: string } | null>(null);

  return (
    <section id="expertise" className="section hairline-top relative">
      <div className="wrap">
        {/* EXPERTISE HEADER */}
        <div className="reveal">
          <SectionLabel index="03" label="Expertise" right="What I do" />
        </div>

        {/* Expertise Interactive Rows */}
        <div className="max-w-5xl space-y-3">
          {portfolio.capabilities.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/capabilities/${c.n}`}
                className="glass-surface group relative block p-6 sm:p-8 rounded-xl hover:border-[var(--accent)]/60 transition-all duration-400 hover:shadow-[0_10px_35px_rgba(0,242,254,0.08)] hover:-translate-y-0.5 overflow-hidden"
                data-cursor
              >
                {/* Background Hover Accent Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-start gap-6">
                    <span className="font-mono text-sm text-[var(--accent)] font-semibold pt-1">
                      {c.n}
                    </span>
                    <div>
                      <h3 className="display text-2xl sm:text-3xl text-[var(--text)] group-hover:text-[var(--accent)] transition-colors duration-300">
                        {c.title}
                      </h3>
                      <p className="muted mt-2 max-w-xl text-[0.98rem] leading-relaxed">
                        {c.desc}
                      </p>
                      <span className="inline-flex items-center gap-1.5 label label-accent text-[0.72rem] mt-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        Explore area & related work <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="self-end md:self-center hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA to explore all expertise */}
        <div className="reveal mt-8 max-w-5xl flex justify-end">
          <Magnetic strength={0.25}>
            <Link to="/capabilities/01" className="btn btn-ghost" data-cursor>
              Explore all expertise <ArrowUpRight className="arrow" />
            </Link>
          </Magnetic>
        </div>

        {/* TECH STACK INSPECTOR */}
        <div className="mt-28 md:mt-36">
          <div className="reveal flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <span className="label label-accent">04</span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="label font-semibold text-[var(--text)]">Tools / Technology</span>
            </div>
            <span className="label hidden sm:block text-[var(--muted)]">Hover to inspect</span>
          </div>

          <div className="grid gap-10 lg:gap-14 lg:grid-cols-[1.4fr_1fr] items-start">
            {/* Tech Clusters */}
            <div className="space-y-8">
              {portfolio.stack.map((group, gIdx) => (
                <motion.div
                  key={group.group}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: gIdx * 0.1 }}
                >
                  <div className="label mb-3 text-[var(--accent)] font-semibold">{group.group}</div>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((it) => {
                      const isHovered = active?.name === it.name;
                      return (
                        <button
                          key={it.name}
                          className={`chip font-mono text-[0.88rem] cursor-pointer ${
                            isHovered ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--surface-2)] shadow-[0_0_15px_rgba(0,242,254,0.2)]" : ""
                          }`}
                          onMouseEnter={() => setActive({ name: it.name, desc: it.desc })}
                          onMouseLeave={() => setActive(null)}
                          onClick={() => setActive({ name: it.name, desc: it.desc })}
                          data-cursor
                        >
                          <span
                            className="inline-block h-1.5 w-1.5 rounded-full"
                            style={{ background: isHovered ? "var(--accent)" : "var(--muted)" }}
                          />
                          {it.name}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Live Interactive Info HUD */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div
                className="glass-surface border-[var(--border-strong)] rounded-xl p-7 min-h-[240px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="label text-[0.68rem]">Tool Inspector</span>
                    <span className="label label-accent text-[0.68rem]">{active ? "SELECTED" : "READY"}</span>
                  </div>
                  {active ? (
                    <div>
                      <div className="display accent-word text-3xl sm:text-4xl leading-none">
                        {active.name}
                      </div>
                      <p className="text-[var(--text)] mt-4 text-[1.02rem] leading-relaxed">
                        {active.desc}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="display text-[var(--muted)] text-3xl sm:text-4xl leading-none">
                        Hover a tool
                      </div>
                      <p className="muted mt-4 text-[0.98rem] leading-relaxed">
                        Move your cursor over a technology to see how I use it in projects and practice.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-[var(--border)]">
                  <div className="eq">
                    <span /><span /><span /><span /><span /><span />
                  </div>
                  <span className="font-mono text-xs text-[var(--faint)]">TOOLS.INFO</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* INFINITE MARQUEE STRIP */}
        <div className="mt-24 marquee py-7 border-y border-[var(--border)] bg-[var(--surface)]/30 backdrop-blur-sm">
          <div className="marquee-track">
            {[...portfolio.marqueeWords, ...portfolio.marqueeWords, ...portfolio.marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="display text-3xl sm:text-4xl md:text-5xl text-[var(--text)] hover:text-[var(--accent)] transition-colors">
                  {w}
                </span>
                <span className="text-[var(--accent)] text-xl opacity-70">
                  ✳
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
