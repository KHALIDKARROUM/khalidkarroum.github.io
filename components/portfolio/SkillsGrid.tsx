import Link from 'next/link';
import {
  logoFreeTools,
  skillEvidence,
  skillGroups,
  skillLogos,
} from '@/data/skills';

type SkillsGridProps = { detailed?: boolean };

export function SkillsGrid({ detailed = false }: SkillsGridProps) {
  return (
    <div className={`toolkit${detailed ? ' is-detailed' : ''}`}>
      {skillGroups.map((group, index) => {
        const isTool = (item: string) =>
          Boolean(skillLogos[item]) || logoFreeTools.has(item);
        const tools = group.items.filter(isTool);
        const concepts = group.items.filter((item) => !isTool(item));
        return (
          <section className="toolkit-group" key={group.title}>
            <header>
              <span className="toolkit-num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{group.title}</h3>
            </header>
            <p className="toolkit-desc">{group.description}</p>
            <ul className="toolkit-tools" aria-label={`${group.title} tools`}>
              {tools.map((item) => {
                const evidence = skillEvidence[item];
                const content = (
                  <>
                    {detailed && skillLogos[item] && (
                      <img
                        src={skillLogos[item]}
                        alt=""
                        width={16}
                        height={16}
                        loading="lazy"
                      />
                    )}
                    {item}
                  </>
                );
                return (
                  <li key={item}>
                    {evidence ? (
                      <Link
                        href={`/projects/${evidence.project}${evidence.section ? `#${evidence.section}` : ''}`}
                        title="See it used in a project"
                      >
                        {content}
                        <sup aria-hidden="true">↗</sup>
                      </Link>
                    ) : (
                      <span>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <ul
              className="toolkit-concepts"
              aria-label={`${group.title} practices`}
            >
              {concepts.map((item) => {
                const evidence = skillEvidence[item];
                return (
                  <li key={item}>
                    {evidence ? (
                      <Link
                        href={`/projects/${evidence.project}${evidence.section ? `#${evidence.section}` : ''}`}
                      >
                        {item}
                      </Link>
                    ) : (
                      item
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
