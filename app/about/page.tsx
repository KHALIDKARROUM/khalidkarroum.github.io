import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EducationTimeline } from '@/components/portfolio/EducationTimeline';
import { GithubIcon, LinkedInIcon } from '@/components/portfolio/BrandIcons';
import { ResumeLink } from '@/components/portfolio/ResumeLink';
import { education } from '@/data/education';
import { languages, profile, technicalInterests } from '@/data/profile';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Khalid Karroum: his interests in data and machine learning, his hands-on approach to building, and what he’s working on now.',
};

export default function AboutPage() {
  return (
    <main id="main-content" className="page about" tabIndex={-1}>
      <header className="page-head about-head">
        <p className="section-mark">
          <span>§01</span> About
        </p>
        <h1>
          Hi, I’m Khalid. <em>Curious about data, hands-on with ideas.</em>
        </h1>
      </header>

      <div className="about-grid">
        <div className="about-prose">
          <p className="dropcap">
            Data, machine learning, and software are what I work with. What I enjoy is
            connecting the pieces: understanding a problem, testing an idea, and
            turning it into something useful.
          </p>
          <p>
            I’m drawn to problems where data helps make sense of something —
            financial risk, unusual patterns in network traffic, what a changing
            market is telling us. That’s what pulls me toward statistical
            modeling, anomaly detection, and financial data science.
          </p>
          <p>
            I also care about the software around a model: how it’s used,
            tested, and kept reliable. Building helps me learn — wiring the
            data, the model and the interface together surfaces details a
            notebook on its own can miss.
          </p>
          <blockquote className="maxim">
            Understand it. Test it. <em>Make it useful.</em>
          </blockquote>
          <p>
            In practice that means starting with a simple baseline, testing my
            assumptions, and being explicit about limitations. In one project
            no fancier model cleared the bar to replace a last-known-price
            baseline — so that’s what I reported.
          </p>
          <nav className="about-follow" aria-label="Explore my interests">
            <Link className="inline-link" href="/projects/aegis-credit">
              Financial data science <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link className="inline-link" href="/projects/netguard">
              Anomaly detection <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link className="inline-link" href="/projects/price-monitor">
              Forecasting <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <aside className="about-card" aria-label="At a glance">
          <p className="label">At a glance</p>
          <dl>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Studying</dt>
              <dd>
                {education[0].degree}
                <span>{education[0].field}</span>
              </dd>
            </div>
            <div>
              <dt>Interests</dt>
              <dd>{technicalInterests.join(', ')}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>
                {languages.map((language) => (
                  <span key={language.code}>
                    {language.name} — {language.level}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="about-card-links">
            <a href={profile.github}>
              <GithubIcon size={15} /> GitHub
            </a>
            <a href={profile.linkedIn}>
              <LinkedInIcon size={15} /> LinkedIn
            </a>
          </div>
        </aside>
      </div>

      <section className="chapter" aria-labelledby="education-title">
        <div className="section-heading">
          <p className="section-mark">
            <span>§</span> Education
          </p>
          <h2 id="education-title">
            Mathematics first, <em>then data.</em>
          </h2>
        </div>
        <EducationTimeline />
      </section>

      <section className="about-close" aria-labelledby="about-close-title">
        <h2 id="about-close-title">
          Have something in mind? <em>I’d like to hear it.</em>
        </h2>
        <p>
          Open to conversations about data, machine learning and things worth
          building — and looking for a six-month PFE internship starting{' '}
          {profile.internship.startDate}.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">
            Say hello <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <ResumeLink />
        </div>
      </section>
    </main>
  );
}
