import type { Metadata } from 'next';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Machine learning, data analysis, and backend projects by Khalid Karroum.',
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <header className="page-head">
        <p className="section-mark">
          <span>§02</span> Index of work
        </p>
        <h1>
          Seven projects, <em>each with its limits written down.</em>
        </h1>
        <p className="page-lede">
          From a completed internship to coursework and personal builds. Every
          case study covers the problem, the approach, what was measured, and
          what still needs validating.
        </p>
      </header>
      <div className="work-list">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            headingLevel={2}
          />
        ))}
      </div>
    </main>
  );
}
