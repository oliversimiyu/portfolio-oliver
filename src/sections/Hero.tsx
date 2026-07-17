import { heroData } from '../data/portfolioData';

export function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-copy">
        <p className="eyebrow">{heroData.eyebrow}</p>
        <h1>{heroData.title}</h1>
        <p className="hero-subtitle">{heroData.subtitle}</p>
        <p className="hero-description">{heroData.description}</p>
        <div className="hero-meta">{heroData.location}</div>
        <a className="hero-cta" href={heroData.ctaHref}>
          {heroData.ctaText}
        </a>
      </div>
      <div className="hero-visual" />
    </section>
  );
}
