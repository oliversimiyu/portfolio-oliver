import { projects } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="section-block projects-block">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Projects that demonstrate engineering, automation, and cloud skills"
        description="These selected projects highlight API design, infrastructure automation, machine learning, and application architecture."
      />
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.highlights ? (
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
