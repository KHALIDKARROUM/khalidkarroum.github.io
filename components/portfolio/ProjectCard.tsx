import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

type ProjectCardProps = {
  project: Project;
  index: number;
  headingLevel?: 2 | 3;
};

export function ProjectCard({
  project,
  index,
  headingLevel = 3,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <article className="work-row">
      <span className="work-index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="work-main">
        <p className="work-eyebrow">{project.eyebrow}</p>
        <Heading className="work-title">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Heading>
        <p className="work-line">{project.oneLine}</p>
        <p className="work-stack">
          {project.tech.slice(0, 5).join(' / ')}
          {' · '}
          <a
            href={project.repository}
            aria-label={`${project.title} source code on GitHub`}
          >
            source
          </a>
        </p>
      </div>
      <Link
        className="work-thumb"
        href={`/projects/${project.slug}`}
        aria-hidden="true"
        tabIndex={-1}
      >
        <ProjectArtwork slug={project.slug} />
      </Link>
    </article>
  );
}
