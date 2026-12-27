import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectArtwork } from '@/components/portfolio/ProjectArtwork';
import { getProject, projects } from '@/data/projects';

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

  const position = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(position + 1) % projects.length];
  const [heroScreenshot, ...detailScreenshots] = project.screenshots ?? [];
  let figure = 1;

  const contents = [
    { id: 'problem', title: 'Problem' },
    { id: 'result', title: 'Result' },
    ...(project.metrics?.length
      ? [{ id: 'evaluation', title: 'Evaluation' }]
      : []),
    ...(project.architecture?.length
      ? [{ id: 'workflow', title: 'Workflow' }]
      : []),
    ...project.sections.map((section, index) => ({
      id: section.id ?? `section-${index + 1}`,
      title: section.title,
    })),
    ...(detailScreenshots.length
      ? [{ id: 'figures', title: 'Inside the analysis' }]
      : []),
    { id: 'lessons', title: 'What I learned' },
    { id: 'next-steps', title: 'Next steps' },
  ];

  return (
    <main id="main-content" className="page case" tabIndex={-1}>
      <header className="case-head" aria-labelledby="project-title">
        <p className="case-crumbs">
          <Link href="/projects">
            <ArrowLeft size={13} aria-hidden="true" /> Index
          </Link>
          <span>
            Case {String(position + 1).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}
          </span>
        </p>
        <p className="section-mark">
          <span>§</span> {project.eyebrow}
        </p>
        <h1 id="project-title">{project.title}</h1>
        <p className="case-lede">{project.summary}</p>
        <dl className="case-meta">
          <div>
            <dt>Focus</dt>
            <dd>{project.tags.join(', ')}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.tech.join(', ')}</dd>
          </div>
          <div>
            <dt>{project.demo ? 'Source & demo' : 'Source'}</dt>
            <dd>
              <a className="inline-link" href={project.repository}>
                GitHub repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              {project.demo && (
                <>
                  <br />
                  <a className="inline-link" href={project.demo}>
                    {project.demoLabel ?? 'Live dashboard'}{' '}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </>
              )}
            </dd>
          </div>
        </dl>
      </header>

      <figure className="case-figure">
        {heroScreenshot ? (
          <a
            href={heroScreenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open screenshot in a new tab"
          >
            <img
              src={heroScreenshot.src}
              alt={heroScreenshot.alt}
              width={heroScreenshot.width}
              height={heroScreenshot.height}
            />
          </a>
        ) : (
          <ProjectArtwork slug={project.slug} />
        )}
        <figcaption>
          <span>Fig. {figure++}</span>
          {heroScreenshot
            ? heroScreenshot.caption
            : 'Illustrative motif for this project — decorative, not a reported result.'}
        </figcaption>
      </figure>

      <div className="case-body">
        <aside className="case-rail" aria-label="Contents">
          <p className="label">Contents</p>
          <ol>
            {contents.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.title}</a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="case-article">
          <section id="problem" aria-labelledby="problem-title">
            <h2 id="problem-title">Problem</h2>
            <p className="case-pull">{project.problem}</p>
          </section>

          <section id="result" aria-labelledby="result-title">
            <h2 id="result-title">Result</h2>
            <p>{project.outcome}</p>
          </section>

          {project.metrics && project.metrics.length > 0 && (
            <section id="evaluation" aria-labelledby="evaluation-title">
              <h2 id="evaluation-title">Evaluation</h2>
              <dl className="metrics">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>
                      <strong>{metric.value}</strong>
                      <span>{metric.context}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <section id="workflow" aria-labelledby="workflow-title">
              <h2 id="workflow-title">Workflow</h2>
              <ol className="flow">
                {project.architecture.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          {project.sections.map((section, index) => (
            <section
              id={section.id ?? `section-${index + 1}`}
              key={section.title}
              aria-labelledby={`detail-${index + 1}`}
            >
              <h2 id={`detail-${index + 1}`}>{section.title}</h2>
              <p>{section.summary}</p>
              {section.bullets && (
                <ul className="ticks">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {detailScreenshots.length > 0 && (
            <section id="figures" aria-labelledby="figures-title">
              <h2 id="figures-title">Inside the analysis</h2>
              {detailScreenshots.map((screenshot) => (
                <figure className="case-figure inline" key={screenshot.src}>
                  <a
                    href={screenshot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${screenshot.alt} Open full-size image in a new tab.`}
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>
                    <span>Fig. {figure++}</span>
                    {screenshot.caption}
                  </figcaption>
                </figure>
              ))}
            </section>
          )}

          <div className="case-twin">
            <section id="lessons" aria-labelledby="lessons-title">
              <h2 id="lessons-title">What I learned</h2>
              <ol className="numbered">
                {project.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ol>
            </section>
            <section id="next-steps" aria-labelledby="next-steps-title">
              <h2 id="next-steps-title">Next steps</h2>
              <ol className="numbered">
                {project.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          </div>

          {project.evidence && (
            <section aria-labelledby="evidence-title">
              <h2 id="evidence-title">Sources</h2>
              <ul className="sources">
                {project.evidence.map((source) => (
                  <li key={source.url}>
                    <a className="inline-link" href={source.url}>
                      {source.label}{' '}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </div>

      <nav className="case-next" aria-label="Next project">
        <span className="label">Next case</span>
        <Link href={`/projects/${next.slug}`}>
          {next.title} <ArrowRight aria-hidden="true" />
        </Link>
        <p>{next.oneLine}</p>
      </nav>
    </main>
  );
}
