import Link from 'next/link';
import type { Project } from '@/types/portfolio';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { ProjectArtwork } from './ProjectArtwork';

type ProjectCardProps = {
  project: Project;
  headingLevel?: 2 | 3;
};

export function projectCategory(project: Project) {
  return project.eyebrow.split(' · ').join(', ');
}

const MAX_TECH = 5;

export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const href = `/projects/${project.slug}`;
  const shownTech = project.tech.slice(0, MAX_TECH);
  const hiddenTech = project.tech.length - shownTech.length;

  return (
    <article className="project-card">
      <Link
        className="project-media"
        href={href}
        aria-hidden="true"
        tabIndex={-1}
      >
        <ProjectArtwork slug={project.slug} />
      </Link>
      <div className="project-body">
        <p className="project-category">{projectCategory(project)}</p>
        <Heading className="project-title">
          <Link href={href}>{project.title}</Link>
        </Heading>
        <p className="project-line">{project.oneLine}</p>
        <ul className="tech-tags" aria-label="Technologies">
          {shownTech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
          {hiddenTech > 0 && (
            <li className="tech-more" aria-label={`${hiddenTech} more`}>
              +{hiddenTech}
            </li>
          )}
        </ul>
        <p className="project-links">
          <Link className="button button-small button-primary" href={href}>
            View project
          </Link>
          <a
            className="button button-small button-secondary"
            href={project.repository}
            aria-label={`${project.title} source code on GitHub`}
          >
            <GithubIcon size={15} />
            Code
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </article>
  );
}

export function ProjectGrid({
  projects,
  headingLevel = 3,
}: {
  projects: Project[];
  headingLevel?: 2 | 3;
}) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  );
}
