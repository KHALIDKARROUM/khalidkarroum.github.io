import type { Metadata } from 'next';
import { Download, Mail } from 'lucide-react';
import { AvailabilityDetails } from '@/components/portfolio/AvailabilityDetails';
import { ContactLinks } from '@/components/portfolio/ContactCTA';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Email or call Khalid Karroum, download his CV, and explore six-month PFE internship opportunities starting January 2027.',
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
        <p className="hero-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <Mail size={16} aria-hidden="true" />
            Email me
          </a>
          {profile.resume.available && (
            <a
              className="button button-secondary"
              href={profile.resume.path}
              download="Khalid-Karroum-CV.pdf"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          )}
        </p>
      </header>

      <ContactLinks />

      <section
        className="availability-panel"
        aria-labelledby="availability-title"
      >
        <h2 id="availability-title">
          <span className="status-dot" aria-hidden="true" />
          Internship availability
        </h2>
        <AvailabilityDetails />
      </section>
    </main>
  );
}
