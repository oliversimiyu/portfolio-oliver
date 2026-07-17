import { Link } from 'react-router-dom';
import { heroData } from '../data/portfolioData';

export function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-copy">
        <p className="eyebrow">{heroData.eyebrow}</p>
        <h1>{heroData.title}</h1>
        <p className="hero-subtitle">{heroData.subtitle}</p>
        <p className="hero-description">{heroData.description}</p>
        <div className="hero-actions">
          <Link className="hero-cta" to="/contact">
            {heroData.ctaText}
          </Link>
          <Link className="hero-secondary-link" to="/work">
            View projects
          </Link>
        </div>
        <div className="hero-meta">📍 {heroData.location}</div>
      </div>
      <div className="hero-visual">
        <div className="window-bar">
          <span className="window-dot" />
          <span className="window-dot" />
          <span className="window-dot" />
          <span className="window-title">oliver@production ~ deploy.sh</span>
        </div>
        <div className="window-body">
          <p className="window-line">
            <span className="ln">1</span>
            <span><span className="tok-key">const</span> engineer = <span className="tok-fn">build</span>(<span className="tok-str">'ideas'</span>);</span>
          </p>
          <p className="window-line">
            <span className="ln">2</span>
            <span><span className="tok-fn">deploy</span>(engineer, <span className="tok-str">'production'</span>);</span>
          </p>
          <p className="window-line">
            <span className="ln">3</span>
            <span><span className="tok-key">await</span> <span className="tok-fn">optimize</span>(<span className="tok-str">'infrastructure'</span>);</span>
          </p>
          <p className="window-line">
            <span className="ln">4</span>
            <span><span className="tok-key">return</span> <span className="tok-str">'reliable systems'</span>;</span>
          </p>
        </div>
        <div className="hero-tags">
          <span className="hero-tag">Laravel</span>
          <span className="hero-tag">Django</span>
          <span className="hero-tag">React</span>
          <span className="hero-tag">Docker</span>
          <span className="hero-tag">AWS</span>
        </div>
      </div>
    </section>
  );
}
