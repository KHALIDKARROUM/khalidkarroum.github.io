import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactCTA } from '@/components/portfolio/ContactCTA';
import { EducationTimeline } from '@/components/portfolio/EducationTimeline';
import { experience } from '@/data/experience';
import { languages, profile, technicalInterests } from '@/data/profile';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Khalid Karroum: his interests in data and machine learning, how he works, his internship experience, and his education.',
};

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page about-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Hi, I’m Khalid.</h1>
        <p>
          I work with data, machine learning, and software. What I enjoy is
          connecting the pieces: understanding a problem, testing an idea, and
          turning it into something useful.
        </p>
      </header>

      <section className="about-row" aria-labelledby="curiosity-title">
        <h2 id="curiosity-title">What keeps me curious</h2>
        <div className="about-body">
          <p>
            Problems where data helps make sense of something: understanding
            financial risk, spotting unusual patterns, or working out what a
            changing market is telling us.
          </p>
          <p>
            That’s what draws me to statistical modeling, anomaly detection, and
            financial data science. I also care about the software around a
            model: how it’s used, tested, and kept reliable.
          </p>
          <ul className="tech-tags plain-tags" aria-label="Technical interests">
            {technicalInterests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-row" aria-labelledby="mindset-title">
        <h2 id="mindset-title">How I like to work</h2>
        <div className="about-body">
          <p>
            I like understanding why a result works, where it falls short, and
            whether it answers the original question. I start with a simple
            baseline, test my assumptions, and make the limitations clear.
          </p>
          <p>
            Building helps me learn. Connecting the data, the model, and the
            interface makes me think about details that a notebook on its own
            can miss.
          </p>
          <p className="about-principle">
            Understand it. Test it. Make it useful.
          </p>
        </div>
      </section>

      <section className="about-row" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="about-body">
          {experience.map((item) => (
            <article className="experience-entry" key={item.id}>
              <p className="experience-meta">{item.type}</p>
              <h3>{item.role}</h3>
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <ul className="tech-tags" aria-label="Technologies">
                {item.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <Link
                className="text-link"
                href={`/projects/${item.projectSlug}`}
              >
                Read the {item.project} case study
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="about-row" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="about-body">
          <EducationTimeline />
        </div>
      </section>

      <section className="about-row" aria-labelledby="languages-title">
        <h2 id="languages-title">Languages</h2>
        <div className="about-body">
          <dl className="language-list">
            {languages.map((language) => (
              <div key={language.code}>
                <dt>{language.name}</dt>
                <dd>
                  {language.level === 'Native'
                    ? 'Native'
                    : `${language.level}, ${language.description.toLowerCase()}`}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactCTA title="Have something in mind?">
        <p>
          I’m open to conversations about data, machine learning, and things
          worth building, and I’m looking for a {profile.internship.duration}{' '}
          PFE internship starting in {profile.internship.startDate}.
        </p>
      </ContactCTA>
    </main>
  );
}
