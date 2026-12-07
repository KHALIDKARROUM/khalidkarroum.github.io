import Link from 'next/link';
import { ContactCTA } from '@/components/portfolio/ContactCTA';
import { ModelCard } from '@/components/portfolio/ModelCard';
import { ProjectIndex } from '@/components/portfolio/ProjectCard';
import { SectionHeading } from '@/components/portfolio/SectionHeading';
import { SkillsSummary } from '@/components/portfolio/SkillsGrid';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

export default function Home() {
  const [firstName, ...lastName] = profile.name.split(' ');

  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-name">
            <span>{firstName}</span> <span>{lastName.join(' ')}</span>
          </h1>
          <p className="hero-role">
            Data scientist and machine-learning engineer
          </p>
          <p className="hero-lead">
            {profile.positioning} I care as much about the evaluation and the
            software around a model as about the model itself.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#projects">
              See the projects
            </Link>
            {profile.resume.available && (
              <a
                className="button button-secondary"
                href={profile.resume.path}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View CV (opens in a new tab)"
              >
                View CV
              </a>
            )}
            <a className="hero-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
        <ModelCard />
      </section>

      <section
        id="projects"
        className="home-section"
        aria-labelledby="projects-title"
      >
        <SectionHeading
          title="Projects"
          id="projects-title"
          action={
            <Link className="text-link" href="/projects">
              All {projects.length} projects
            </Link>
          }
        >
          <p>
            From a completed internship to coursework and personal builds. Each
            case study covers the problem, the approach, what the results do and
            don’t show, and what I would do next.
          </p>
        </SectionHeading>
        <ProjectIndex projects={projects} />
      </section>

      <section
        id="skills"
        className="home-section home-skills"
        aria-labelledby="skills-title"
      >
        <SectionHeading
          title="Skills"
          id="skills-title"
          action={
            <Link className="text-link" href="/skills">
              Skills with evidence
            </Link>
          }
        >
          <p>
            Underlined skills link to the project where I used them. The rest
            are tools and topics I know but haven’t published a project with
            yet.
          </p>
        </SectionHeading>
        <SkillsSummary />
      </section>

      <section
        id="about"
        className="home-section home-about"
        aria-labelledby="about-title"
      >
        <h2 id="about-title">How I work</h2>
        <div className="home-about-body">
          <p className="home-about-principle">
            Start with a baseline. Test the assumptions. Write down the limits.
          </p>
          <p>
            I’m drawn to financial data science, unusual patterns, and making a
            model work inside a real application. In Price Monitor, none of the
            more complex forecasters improved enough on a simple
            last-known-price baseline to replace it, and the case study says so.
          </p>
          <Link className="text-link" href="/about">
            More about me
          </Link>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
