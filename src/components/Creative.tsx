import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { ArrowUpRight, SectionLabel } from "./ui";
import c1 from "../assets/creative/c1.jpg";
import c2 from "../assets/creative/c2.jpg";
import c3 from "../assets/creative/c3.jpg";
import c4 from "../assets/creative/c4.jpg";

const images = [c1, c2, c3, c4];

function CreativeItem({
  src,
  item,
  ratio,
  delay = 0,
}: {
  src: string;
  item: (typeof portfolio.creative)[number];
  ratio: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
      className="creative-item group relative rounded-xl overflow-hidden shadow-xl"
      style={{ aspectRatio: ratio }}
      data-cursor
    >
      <img
        src={src}
        alt={`${item.label} — ${item.caption}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="reveal-info">
        <div className="creative-info-panel flex items-end justify-between gap-3">
          <div>
            <div className="label label-accent text-xs mb-1 font-mono">{item.label}</div>
            <div className="display text-xl sm:text-2xl text-[var(--text)] leading-tight">
              {item.caption}
            </div>
          </div>
          <span className="label flex items-center gap-1 text-xs whitespace-nowrap text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
            {item.year} <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Creative() {
  const c = portfolio.creative;
  return (
    <section id="creative" className="section hairline-top relative">
      <div className="wrap">
        <div className="reveal">
          <SectionLabel index="06" label="Creative Work" right="Gallery" />
        </div>

        <div className="grid gap-8 lg:gap-14 lg:grid-cols-[1.2fr_1fr] mb-14 md:mb-18">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="display h2 text-3xl sm:text-4xl md:text-5xl leading-tight"
          >
           Photography,
            <br />
           visual storytelling, <span className="italic-serif accent-word">&</span> design
            editing.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="muted lead self-end max-w-md text-[1.05rem] leading-relaxed"
          >
            A collection of my work in photography, photo manipulation, color grading, UI/UX and video editing — the creative side that influences how I design and build.
          </motion.p>
        </div>

        {/* Asymmetric Gallery Bento */}
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-[1.8fr_1fr]">
            <CreativeItem src={images[0]} item={c[0]} ratio="16 / 10" />
            <CreativeItem src={images[1]} item={c[1]} ratio="16 / 10" delay={100} />
          </div>
          <div className="grid gap-5 md:grid-cols-[1fr_1.8fr]">
            <CreativeItem src={images[2]} item={c[2]} ratio="16 / 10" />
            <CreativeItem src={images[3]} item={c[3]} ratio="16 / 10" delay={100} />
          </div>
        </div>
      </div>
    </section>
  );
}
