import Link from 'next/link';
import { experience } from '@/data/experience';

export function ExperienceList() {
  return (
    <div className="experience-list">
      {experience.map((item) => (
        <article className="experience-card" key={item.id}>
          <div className="experience-head">
            <div>
              <h3>{item.role}</h3>
              <p className="experience-focus">{item.focus}</p>
            </div>
            <span className="badge badge-green">{item.type}</span>
          </div>
          <p className="experience-summary">{item.summary}</p>
          <ul className="experience-highlights">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div className="experience-foot">
            <ul className="tech-tags" aria-label="Technologies">
              {item.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <Link className="text-link" href={`/projects/${item.projectSlug}`}>
              See the {item.project} project
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
