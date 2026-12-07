import Link from 'next/link';
import { skillEvidence, skillGroups, skillLogos } from '@/data/skills';
import { getProject } from '@/data/projects';

function evidenceFor(item: string) {
  const evidence = skillEvidence[item];
  const project = evidence ? getProject(evidence.project) : undefined;
  if (!evidence || !project) return undefined;
  return {
    project,
    href: `/projects/${project.slug}${evidence.section ? '#' + evidence.section : ''}`,
  };
}

function SkillName({ item }: { item: string }) {
  const logo = skillLogos[item];
  return (
    <span className="skill-name">
      {logo && (
        <span className="skill-logo" aria-hidden="true">
          <img src={logo} alt="" width={16} height={16} />
        </span>
      )}
      {item}
    </span>
  );
}

/** Home page form: every skill grouped by area, with tool logos. */
export function SkillsSummary() {
  return (
    <div className="skill-cards">
      {skillGroups.map((group) => (
        <section className="skill-card" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skill-chips">
            {group.items.map((item) => (
              <li key={item}>
                <SkillName item={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Full form for the skills page: each skill next to the project that shows it. */
export function SkillsGrid() {
  return (
    <div className="skills-tables">
      {skillGroups.map((group, index) => (
        <section
          className="skill-group"
          key={group.title}
          aria-labelledby={`skill-group-${index}`}
        >
          <h2 id={`skill-group-${index}`}>{group.title}</h2>
          <p>{group.description}</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Skill</th>
                <th scope="col">Shown in</th>
              </tr>
            </thead>
            <tbody>
              {group.items.map((item) => {
                const evidence = evidenceFor(item);
                return (
                  <tr key={item}>
                    <th scope="row">
                      <SkillName item={item} />
                    </th>
                    <td>
                      {evidence ? (
                        <Link href={evidence.href}>
                          {evidence.project.title}
                        </Link>
                      ) : (
                        <span className="is-familiar">Familiarity</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
