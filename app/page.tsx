import Link from 'next/link';
import { Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedInIcon } from '@/components/portfolio/BrandIcons';
import { ContactCTA } from '@/components/portfolio/ContactCTA';
import { EducationTimeline } from '@/components/portfolio/EducationTimeline';
import { ExperienceList } from '@/components/portfolio/ExperienceList';
import { ProjectGrid } from '@/components/portfolio/ProjectCard';
import { QuickFacts } from '@/components/portfolio/QuickFacts';
import { SectionHeading } from '@/components/portfolio/SectionHeading';
import { SkillsSummary } from '@/components/portfolio/SkillsGrid';
import { education } from '@/data/education';
import { profile, technicalInterests } from '@/data/profile';
import { projects } from '@/data/projects';

export default function Home() {
  const [current] = education;

  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="badge badge-green hero-badge">
            <span className="status-dot" aria-hidden="true" />
            Open to a {profile.internship.durationLabel} PFE internship from{' '}
            {profile.internship.startDate}
          </p>
          <div className="hero-identity">
            <span className="avatar" aria-hidden="true">
              KK
            </span>
            <div>
              <h1 id="hero-title">{profile.name}</h1>
              <p className="hero-role">{profile.role}</p>
            </div>
          </div>
          <p className="hero-lead">
            Master’s student in {current.field} at {current.institution}. I
            build machine-learning models and the applications around them, from
            data collection and analysis to dashboards and APIs.
          </p>
          <p className="hero-location">
            <MapPin size={16} aria-hidden="true" />
            {profile.location}
          </p>
          <div className="hero-actions">
            {profile.resume.available && (
              <a
                className="button button-primary"
                href={profile.resume.path}
                download="Khalid-Karroum-CV.pdf"
              >
                <Download size={17} aria-hidden="true" />
                Download CV
              </a>
            )}
            <a
              className="button button-secondary"
              href={`mailto:${profile.email}`}
            >
              <Mail size={17} aria-hidden="true" />
              Email me
            </a>
            <a
              className="icon-button icon-button-large"
              href={profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              title="LinkedIn"
            >
              <LinkedInIcon size={19} />
            </a>
            <a
              className="icon-button icon-button-large"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              title="GitHub"
            >
              <GithubIcon size={20} />
            </a>
          </div>
        </div>
        <QuickFacts />
      </section>

      <section
        id="about"
        className="home-section about-section"
        aria-labelledby="about-title"
      >
        <SectionHeading title="About me" id="about-title" />
        <div className="about-columns">
          <div>
            <p>
              I enjoy connecting the pieces of a data project: understanding the
              problem, preparing the data, testing a model, and turning it into
              something people can use. I’m especially interested in financial
              data, anomaly detection, and putting models into real
              applications.
            </p>
            <p>
              I like to start with a simple baseline, test my assumptions, and
              say clearly what a result does and doesn’t show.
            </p>
            <Link className="text-link" href="/about">
              Read more about me
            </Link>
          </div>
          <div>
            <h3 className="small-heading">Areas of interest</h3>
            <ul className="tech-tags plain-tags">
              {technicalInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="home-section"
        aria-labelledby="experience-title"
      >
        <SectionHeading title="Experience" id="experience-title" />
        <ExperienceList />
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
              View all projects
            </Link>
          }
        >
          <p>
            Machine learning, data analysis and backend projects. Open a project
            to see the problem, my approach and the results.
          </p>
        </SectionHeading>
        <ProjectGrid projects={projects} />
      </section>

      <section
        id="skills"
        className="home-section"
        aria-labelledby="skills-title"
      >
        <SectionHeading
          title="Skills"
          id="skills-title"
          action={
            <Link className="text-link" href="/skills">
              See where I used each skill
            </Link>
          }
        />
        <SkillsSummary />
      </section>

      <section
        id="education"
        className="home-section"
        aria-labelledby="education-title"
      >
        <SectionHeading title="Education" id="education-title" />
        <EducationTimeline />
      </section>

      <ContactCTA />
    </main>
  );
}
