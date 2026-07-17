import { skillGroups } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { SkillGroup } from '../components/SkillGroup';

export function Skills() {
  return (
    <section id="skills" className="section-block skills-block">
      <SectionHeading
        eyebrow="Skills"
        title="Technical strengths across engineering and operations"
        description="I combine software engineering, infrastructure automation, and security practices to deliver practical solutions." 
      />
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} title={group.title} items={group.items} />
        ))}
      </div>
    </section>
  );
}
