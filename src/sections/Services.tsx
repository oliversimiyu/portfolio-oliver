import { services } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Services() {
  return (
    <section id="services" className="section-block services-block">
      <SectionHeading
        eyebrow="Services"
        title="How I help teams and businesses"
        description="From development to deployment, I deliver high-quality technical solutions with strong operational reliability."
      />
      <div className="card-grid">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
