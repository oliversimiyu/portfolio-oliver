import { experienceCards } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="section-block experience-block">
      <SectionHeading
        eyebrow="Experience"
        title="Roles and responsibilities"
        description="I have worked across engineering, operations, and cloud infrastructure with a strong focus on production-ready systems."
      />
      <div className="card-grid">
        {experienceCards.map((experience) => (
          <article key={experience.title} className="experience-card">
            <h3>{experience.title}</h3>
            <ul>
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
