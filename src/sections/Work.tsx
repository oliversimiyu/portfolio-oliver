const projects = [
  {
    title: 'Webflow-inspired landing page',
    description: 'A bold, modern homepage for a digital product with strong typography and immersive visuals.',
  },
  {
    title: 'Brand experience microsite',
    description: 'A polished portfolio piece built around compelling storytelling and color contrast.',
  },
  {
    title: 'Agency case study page',
    description: 'Clean information hierarchy, elegant spacing, and a professional visual system.',
  },
];

export function Work() {
  return (
    <section id="work" className="section-block">
      <div className="section-copy">
        <p className="eyebrow">Featured work</p>
        <h2>Portfolio websites help you stand out to potential clients.</h2>
        <p>
          I craft digital experiences that highlight your strengths, communicate your process, and convert visitors into opportunities.
        </p>
      </div>
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
