import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { SectionLabel, StateDot } from "./ui";

export default function About() {
  return (
    <section id="about" className="section hairline-top relative">
      <div className="wrap">
        <div className="reveal">
          <SectionLabel index="01" label="About" right="Profile" />
        </div>

        {/* Statement + Bio Bento Layout */}
        <div className="grid gap-12 lg:gap-14 lg:grid-cols-[1.15fr_1fr] items-start">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="display tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.05]"
          >
            {portfolio.about.statement.map((line, i) => {
              const last = i === portfolio.about.statement.length - 1;
              return (
                <span key={i} className="block">
                  {last ? <span className="accent-word">{line}</span> : line}
                </span>
              );
            })}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <p className="lead muted">{portfolio.about.bio}</p>

            {/* Profile Meta Bento Grid */}
            <dl className="glass-surface grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden">
              {portfolio.about.meta.map((m) => (
                <div
                  key={m.k}
                  className="bg-[rgba(10,14,23,0.34)] p-5 transition-colors duration-300 hover:bg-[rgba(24,34,47,0.5)]"
                >
                  <dt className="label mb-1 text-[0.7rem] text-[var(--accent)]">{m.k}</dt>
                  <dd className="m-0 text-[0.95rem] text-[var(--text)] font-medium">{m.v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* Currently Building Sub-section */}
        <div className="mt-24 md:mt-32">
          <div className="reveal flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <span className="label label-accent">02</span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="label font-semibold text-[var(--text)]">Currently</span>
            </div>
            <span className="label hidden sm:block text-[var(--muted)]">Live status</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.currently.map((c, i) => (
              <motion.div
                key={c.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface group relative hover:border-[var(--accent)]/50 rounded-xl p-6 flex flex-col justify-between min-h-[190px] transition-all duration-400 hover:shadow-[0_10px_30px_rgba(0,242,254,0.08)] hover:-translate-y-1"
                data-cursor
              >
                <div className="flex items-center justify-between">
                  <span className="label font-mono text-[0.72rem] text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
                    {c.n} / {c.verb}
                  </span>
                  <StateDot state={c.state} />
                </div>
                <p className="display text-xl sm:text-2xl leading-snug text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {c.text}
                </p>
                <div className="h-0.5 w-full bg-[var(--border)] group-hover:bg-[var(--accent)] transition-colors duration-400 rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
