import type { Metadata } from 'next';
import { ProjectIndex } from '@/components/portfolio/ProjectCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Machine learning, data analysis, and backend projects by Khalid Karroum.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="inner-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Projects</h1>
        <p>
          {projects.length} projects in machine learning, data analysis and
          backend development. Each case study covers the problem, the approach,
          what the results do and don’t show, and what I would do next.
        </p>
      </header>
      <ProjectIndex projects={projects} headingLevel={2} />
    </main>
  );
}
