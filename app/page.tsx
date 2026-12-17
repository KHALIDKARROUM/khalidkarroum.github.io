import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ContactCTA } from '@/components/portfolio/ContactCTA';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { ResumeLink } from '@/components/portfolio/ResumeLink';
import { SectionHeading } from '@/components/portfolio/SectionHeading';
import { SkillsGrid } from '@/components/portfolio/SkillsGrid';
import { ThresholdFigure } from '@/components/portfolio/ThresholdFigure';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { profile } from '@/data/profile';

export default function Home() {
  const current = education[0];
  const internship = experience[0];

  return (
    <main id="main-content" className="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-meta">
          <span>Portfolio · Ed. 2026</span>
          <span>{profile.location}</span>
          <span className="hero-meta-status">
            <i aria-hidden="true" /> Available Feb 2027 — 6-month PFE
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">
              <span className="hero-name">Khalid Karroum</span>
              <span className="hero-line">
                trains models, <em>questions them</em>, and builds the software
                they live in.
              </span>
            </h1>
            <p className="hero-lede">
              Data scientist &amp; machine-learning engineer, currently in a
              Master’s in {current.field.toLowerCase()} at{' '}
              {current.institution}. Credit risk, anomaly detection, forecasting
              — evaluated honestly, shipped as working applications.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#work">
                Read the work <ArrowDown size={15} aria-hidden="true" />
              </Link>
              <ResumeLink />
              <a className="button button-ghost" href={profile.github}>
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ThresholdFigure />
        </div>

        <dl className="hero-facts">
          <div>
            <dt>Projects documented</dt>
            <dd>{String(projects.length).padStart(2, '0')}</dd>
          </div>
          <div>
            <dt>Last role</dt>
            <dd className="small">{internship.role}</dd>
          </div>
          <div>
            <dt>Studying</dt>
            <dd className="small">
              {current.degree}, {current.startYear}–{current.endYear}
            </dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd className="small">Arabic · French · English</dd>
          </div>
        </dl>
      </section>

      <section id="about" className="chapter about-teaser" aria-labelledby="about-title">
        <SectionHeading
          number="01"
          label="About"
          id="about-title"
          title={
            <>
              Curious about data. <em>Hands-on</em> with ideas.
            </>
          }
        />
        <div className="about-teaser-body">
          <p className="dropcap">
            Data, machine learning and software are what I work with — and
            what I enjoy most is connecting the pieces: understanding a problem,
            testing an idea against a plain baseline, and turning what survives
            into something people can actually use.
          </p>
          <p>
            I’m drawn to financial data science, unusual patterns, and the
            unglamorous parts that make a model trustworthy — calibration,
            thresholds, monitoring, and saying clearly what a result does{' '}
            <em>not</em> show.
          </p>
          <Link className="inline-link" href="/about">
            More about me <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="work" className="chapter" aria-labelledby="work-title">
        <div className="chapter-head">
          <SectionHeading
            number="02"
            label="Selected work"
            id="work-title"
            title="Case studies"
          />
          <Link className="inline-link" href="/projects">
            Full index <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="work-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="skills" className="chapter" aria-labelledby="skills-title">
        <div className="chapter-head">
          <SectionHeading
            number="03"
            label="Toolkit"
            id="skills-title"
            title="What I reach for"
          >
            <p className="section-note">
              Items marked ↗ (or underlined) link to the project where they were used.
            </p>
          </SectionHeading>
          <Link className="inline-link" href="/skills">
            Toolkit page <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <SkillsGrid />
      </section>

      <ContactCTA>
        <p>{profile.availability}</p>
      </ContactCTA>
    </main>
  );
}
