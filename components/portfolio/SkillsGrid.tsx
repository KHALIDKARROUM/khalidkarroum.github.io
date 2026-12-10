import { skillGroups, skillLogos } from '@/data/skills';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Search,
} from 'lucide-react';

const icons = [BrainCircuit, Search, BarChart3, Database, Code2, GitBranch];

export function SkillsGrid() {
  return (
    <dl className="skills-list">
      {skillGroups.map((group, index) => {
        const Icon = icons[index % icons.length];
        const tools = group.items.filter((item) => skillLogos[item]);
        const concepts = group.items.filter((item) => !skillLogos[item]);
        return (
          <div className="skill-card" key={group.title}>
            <dt>
              <span className="skill-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              {group.title}
            </dt>
            <dd>
              <p>{group.description}</p>
              <ul className="skill-items">
                {[...tools, ...concepts].map((item) => {
                  const logo = skillLogos[item];
                  return logo ? (
                    <li key={item} className="skill-tool">
                      <span className="skill-chip">
                        <span className="skill-tool-logo">
                          <img
                            src={logo}
                            alt=""
                            width={56}
                            height={32}
                            loading="lazy"
                          />
                        </span>
                        <span className="skill-name">{item}</span>
                      </span>
                    </li>
                  ) : (
                    <li key={item} className="skill-concept">
                      <span aria-hidden="true" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
