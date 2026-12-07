import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectArtwork } from '@/components/portfolio/ProjectArtwork';
import { projectCategory } from '@/components/portfolio/ProjectCard';

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.oneLine,
    openGraph: {
      title: project.title,
      description: project.oneLine,
      images: [],
    },
    twitter: { title: project.title, description: project.oneLine, images: [] },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const [heroScreenshot, ...detailScreenshots] = project.screenshots ?? [];
  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  const detailSections = project.sections.map((section, i) => ({
    ...section,
    anchor: section.id ?? `section-${i + 1}`,
  }));

  const toc = [
    { id: 'problem', label: 'Problem' },
    { id: 'result', label: 'Result' },
    ...(project.metrics?.length
      ? [{ id: 'evaluation', label: 'Evaluation' }]
      : []),
    ...(project.architecture?.length
      ? [{ id: 'workflow', label: 'Workflow' }]
      : []),
    ...detailSections.map((section) => ({
      id: section.anchor,
      label: section.title,
    })),
    ...(detailScreenshots.length
      ? [{ id: 'screenshots', label: 'Inside the analysis' }]
      : []),
    { id: 'lessons', label: 'What I learned' },
  ];

  return (
    <main id="main-content" className="inner-page case-page" tabIndex={-1}>
      <header className="case-intro">
        <p className="back-link">
          <Link href="/projects">
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
        </p>
        <p className="project-category">{projectCategory(project)}</p>
        <h1 id="project-title">{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <div className="case-meta">
          <ul className="tech-tags" aria-label="Technologies">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <a className="button button-primary" href={project.repository}>
            Source code on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      {heroScreenshot ? (
        <figure className="case-figure case-figure-hero">
          <a
            href={heroScreenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the screenshot full size in a new tab"
          >
            <img
              src={heroScreenshot.src}
              alt={heroScreenshot.alt}
              width={heroScreenshot.width}
              height={heroScreenshot.height}
            />
          </a>
          <figcaption>{heroScreenshot.caption}</figcaption>
        </figure>
      ) : (
        <div className="case-figure case-figure-art">
          <ProjectArtwork slug={project.slug} />
        </div>
      )}

      <div className="case-layout">
        <nav className="case-toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="case-content">
          <section id="problem" aria-labelledby="problem-title">
            <h2 id="problem-title">Problem</h2>
            <p>{project.problem}</p>
          </section>

          <section id="result" aria-labelledby="outcome-title">
            <h2 id="outcome-title">Result</h2>
            <p>{project.outcome}</p>
          </section>

          {project.metrics && project.metrics.length > 0 && (
            <section id="evaluation" aria-labelledby="evaluation-title">
              <h2 id="evaluation-title">Evaluation</h2>
              <p className="case-note">
                Each number is shown with the context needed to read it.
              </p>
              <table className="metrics-table">
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Value</th>
                    <th scope="col">Context</th>
                  </tr>
                </thead>
                <tbody>
                  {project.metrics.map((metric) => (
                    <tr key={metric.label}>
                      <th scope="row">{metric.label}</th>
                      <td className="metric-value">{metric.value}</td>
                      <td>{metric.context}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <section id="workflow" aria-labelledby="workflow-title">
              <h2 id="workflow-title">Workflow</h2>
              <ol className="workflow-list">
                {project.architecture.map((step) => (
                  <li key={step}>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {detailSections.map((section, i) => (
            <section
              id={section.anchor}
              key={section.title}
              aria-labelledby={`detail-${i + 1}`}
            >
              <h2 id={`detail-${i + 1}`}>{section.title}</h2>
              <p>{section.summary}</p>
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {detailScreenshots.length > 0 && (
            <section id="screenshots" aria-labelledby="screenshots-title">
              <h2 id="screenshots-title">Inside the analysis</h2>
              {detailScreenshots.map((screenshot) => (
                <figure className="case-figure" key={screenshot.src}>
                  <a
                    href={screenshot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${screenshot.alt} Open full size in a new tab.`}
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </section>
          )}

          <section
            id="lessons"
            className="case-split"
            aria-label="Lessons and next steps"
          >
            <div>
              <h2>What I learned</h2>
              <ul>
                {project.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Next steps</h2>
              <ul>
                {project.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {project.evidence && (
            <section aria-labelledby="sources-title">
              <h2 id="sources-title">Sources</h2>
              <ul className="case-evidence">
                {project.evidence.map((source) => (
                  <li key={source.url}>
                    <a href={source.url}>
                      {source.label}{' '}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {nextProject && nextProject.slug !== project.slug && (
            <Link className="case-next" href={`/projects/${nextProject.slug}`}>
              <span>Next project</span>
              {nextProject.title}
              <small>{nextProject.oneLine}</small>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
