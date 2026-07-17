import { aboutData } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="section-block about-block">
      <div className="section-copy">
        <p className="eyebrow">{aboutData.title}</p>
        <h2>My engineering work combines software and infrastructure.</h2>
        <p>{aboutData.description}</p>
      </div>
      <div className="about-grid">
        <article className="about-card">
          <h3>Core beliefs</h3>
          <ul>
            {aboutData.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="about-card">
          <h3>Approach</h3>
          {aboutData.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </article>
      </div>
    </section>
  );
}
