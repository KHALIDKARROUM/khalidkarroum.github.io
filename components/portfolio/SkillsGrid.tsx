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
          <img src={logo} alt="" width={16} height={16} loading="lazy" />
        </span>
      )}
      {item}
    </span>
  );
}

/** Compact form for the home page: every skill, linked when a project shows it. */
export function SkillsSummary() {
  return (
    <dl className="skills-summary">
      {skillGroups.map((group) => (
        <div key={group.title}>
          <dt>{group.title}</dt>
          <dd>
            <ul>
              {group.items.map((item) => {
                const evidence = evidenceFor(item);
                return (
                  <li key={item}>
                    {evidence ? (
                      <Link
                        href={evidence.href}
                        title={`Shown in ${evidence.project.title}`}
                        aria-label={`${item}, shown in ${evidence.project.title}`}
                      >
                        {item}
                      </Link>
                    ) : (
                      <span className="is-familiar" title="Familiarity">
                        {item}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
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
