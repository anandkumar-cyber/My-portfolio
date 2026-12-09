import { portfolio } from "../data/portfolio";
import { ArrowUpRight, SectionLink } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="hero-sequence" aria-label="Introduction">
      <div className="hero-scene">
        <div className="hero-vignette" aria-hidden="true" />
        <div className="hero-copy hero-copy-primary">
          <p className="hero-kicker"><span /> GREATER NOIDA, INDIA <i /> CREATIVE DEVELOPER</p>
          <h1 className="hero-title">I BUILD<br /><em>INTELLIGENT</em><br />SYSTEMS.</h1>
          <p className="hero-intro">{portfolio.heroIntro}</p>
          <div className="hero-actions">
            <SectionLink to="work" className="hero-cta" ariaLabel="Scroll to selected work">
              View selected work <ArrowUpRight className="arrow" />
            </SectionLink>
            <a className="hero-email" href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          </div>
        </div>
        <p className="hero-index" aria-hidden="true"><span>PORTRAIT STUDY</span><b>001 — 299</b></p>
        <div className="hero-scroll-cue" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
        <span className="sr-only">{portfolio.name}, {portfolio.role}. {portfolio.heroIntro}</span>
      </div>
    </section>
  );
}
