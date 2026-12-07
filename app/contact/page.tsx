import type { Metadata } from 'next';
import Link from 'next/link';
import { AvailabilityDetails } from '@/components/portfolio/AvailabilityDetails';
import { ContactLinks } from '@/components/portfolio/ContactCTA';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Email or call Khalid Karroum, view his CV, and explore six-month PFE internship opportunities starting January 2027.',
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page contact-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Contact</h1>
        <p>
          Email is the quickest way to reach me, whether it’s about an
          internship or anything in data and machine learning.
        </p>
      </header>

      <section
        className="contact-band contact-band-plain"
        aria-label="Contact details"
      >
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ContactLinks />
      </section>

      <section className="about-row" aria-labelledby="availability-title">
        <h2 id="availability-title">
          <span className="status-dot" aria-hidden="true" />
          Internship availability
        </h2>
        <div className="about-body">
          <p>{profile.availability}</p>
          <AvailabilityDetails />
          <p className="hero-actions">
            <Link className="button button-primary" href="/projects">
              See the projects
            </Link>
            <a
              className="button button-secondary"
              href={profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
