import Link from 'next/link';
import type { Project } from '@/types/portfolio';
import { ArrowUpRight } from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';

type Variant = 'feature' | 'card' | 'row';

type ProjectCardProps = {
  project: Project;
  variant?: Variant;
  headingLevel?: 2 | 3;
};

export function projectCategory(project: Project) {
  return project.eyebrow.split(' · ').join(', ');
}

export function ProjectCard({
  project,
  variant = 'card',
  headingLevel = 3,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const href = `/projects/${project.slug}`;

  return (
    <article className={`project project-${variant}`}>
      {variant !== 'row' && (
        <Link
          className="project-media"
          href={href}
          aria-hidden="true"
          tabIndex={-1}
        >
          <ProjectArtwork slug={project.slug} />
        </Link>
      )}
      <div className="project-body">
        <p className="project-category">{projectCategory(project)}</p>
        <Heading className="project-title">
          <Link href={href}>{project.title}</Link>
        </Heading>
        <p className="project-line">
          {variant === 'feature' ? project.summary : project.oneLine}
        </p>
        <ul className="tech-tags" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <p className="project-links">
          <Link href={href}>Read the case study</Link>
          <a
            href={project.repository}
            aria-label={`${project.title} source code on GitHub`}
          >
            Source <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </article>
  );
}

export function ProjectIndex({
  projects,
  headingLevel = 3,
}: {
  projects: Project[];
  headingLevel?: 2 | 3;
}) {
  // First project leads, the next two sit side by side, the rest are rows.
  const [lead, ...rest] = projects;
  const cards = rest.slice(0, 2);
  const rows = rest.slice(2);

  return (
    <div className="project-index">
      {lead && (
        <ProjectCard
          project={lead}
          variant="feature"
          headingLevel={headingLevel}
        />
      )}
      {cards.length > 0 && (
        <div className="project-pair">
          {cards.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingLevel={headingLevel}
            />
          ))}
        </div>
      )}
      {rows.length > 0 && (
        <div className="project-rows">
          {rows.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant="row"
              headingLevel={headingLevel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
