import type { Metadata } from 'next';
import { ProjectGrid } from '@/components/portfolio/ProjectCard';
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
          backend development, including my completed internship project. Open a
          project to see the problem, my approach and the results.
        </p>
      </header>
      <ProjectGrid projects={projects} headingLevel={2} />
    </main>
  );
}
