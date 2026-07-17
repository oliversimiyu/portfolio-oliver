import { introData } from '../data/portfolioData';

export function Intro() {
  return (
    <section id="intro" className="section-block intro-block">
      <div className="section-copy">
        <p className="eyebrow">Short Introduction</p>
        <h2>{introData.title}</h2>
        {introData.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
