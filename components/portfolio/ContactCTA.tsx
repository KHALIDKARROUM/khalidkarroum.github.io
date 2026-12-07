import { Download, Mail, Phone } from 'lucide-react';
import { profile } from '@/data/profile';
import { GithubIcon, LinkedInIcon } from './BrandIcons';

type ContactCTAProps = {
  title?: string;
  intro?: string;
};

export function ContactLinks() {
  return (
    <ul className="contact-grid">
      <li className="contact-email-item">
        <a href={`mailto:${profile.email}`}>
          <Mail size={20} aria-hidden="true" />
          <span>
            <small>Email</small>
            {profile.email}
          </span>
        </a>
      </li>
      <li>
        <a href={`tel:${profile.phone.number}`}>
          <Phone size={20} aria-hidden="true" />
          <span>
            <small>Phone</small>
            {profile.phone.display}
          </span>
        </a>
      </li>
      <li>
        <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
          <LinkedInIcon size={20} />
          <span>
            <small>LinkedIn</small>
            in/khalid-karroum
          </span>
        </a>
      </li>
      <li>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={20} />
          <span>
            <small>GitHub</small>
            {profile.github.split('/').pop()}
          </span>
        </a>
      </li>
    </ul>
  );
}

export function ContactCTA({
  title = 'Let’s talk about your internship',
  intro = `I’m looking for a ${profile.internship.durationLabel} PFE internship starting ${profile.internship.startDate}. The quickest way to reach me is by email.`,
}: ContactCTAProps) {
  return (
    <section
      id="contact"
      className="contact-panel"
      aria-labelledby="contact-title"
    >
      <div className="contact-panel-copy">
        <h2 id="contact-title">{title}</h2>
        <p>{intro}</p>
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
      </div>
      <ContactLinks />
    </section>
  );
}
