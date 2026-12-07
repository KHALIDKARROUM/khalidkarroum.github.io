import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';

type ContactCTAProps = {
  title?: string;
  children?: ReactNode;
};

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li>
        <a href={`tel:${profile.phone.number}`}>
          <span>Phone</span>
          {profile.phone.display}
        </a>
      </li>
      <li>
        <a href={profile.linkedIn}>
          <span>LinkedIn</span>
          khalid-karroum <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </li>
      <li>
        <a href={profile.github}>
          <span>GitHub</span>
          {profile.github.split('/').pop()}{' '}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </li>
      {profile.resume.available && (
        <li>
          <a
            href={profile.resume.path}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="CV, PDF in English (opens in a new tab)"
          >
            <span>CV</span>
            PDF, English <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
}

export function ContactCTA({
  title = 'Looking for a PFE intern from January 2027?',
  children,
}: ContactCTAProps) {
  return (
    <section
      id="contact"
      className="contact-band"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title">{title}</h2>
      {children}
      <a className="contact-email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <ContactLinks />
    </section>
  );
}
