import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AvailabilityDetails } from '@/components/portfolio/AvailabilityDetails';
import { GithubIcon, LinkedInIcon } from '@/components/portfolio/BrandIcons';
import { ResumeLink } from '@/components/portfolio/ResumeLink';
import { profile, socialAccounts } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Email or call Khalid Karroum, view his CV, and explore six-month PFE internship opportunities starting February 2027.',
};

const socialIcons = { linkedin: LinkedInIcon, github: GithubIcon };

export default function ContactPage() {
  return (
    <main id="main-content" className="page contact" tabIndex={-1}>
      <header className="page-head">
        <p className="section-mark">
          <span>§04</span> Correspondence
        </p>
        <h1 id="contact-title">
          Write to me. <em>I answer.</em>
        </h1>
        <p className="page-lede">
          About data-science and machine-learning opportunities, a project, or
          a question about one of my case studies.
        </p>
      </header>

      <section className="contact-lines" aria-label="Direct contact">
        <a href={`mailto:${profile.email}`}>
          <span className="label">Email</span>
          <span className="contact-value">{profile.email}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href={`tel:${profile.phone.number}`}>
          <span className="label">Phone</span>
          <span className="contact-value">{profile.phone.display}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        {socialAccounts.map((account) => {
          const Icon = socialIcons[account.platform];
          return (
            <a
              href={account.url}
              key={account.platform}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${account.name} — ${account.handle} (opens in a new tab)`}
            >
              <span className="label">
                <Icon size={13} /> {account.name}
              </span>
              <span className="contact-value">@{account.handle}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          );
        })}
      </section>

      <section className="opportunity" aria-labelledby="opportunity-title">
        <div>
          <p className="section-mark">
            <span className="live-dot" aria-hidden="true" /> Open to
            opportunities
          </p>
          <h2 id="opportunity-title">
            Let’s put data <em>to work.</em>
          </h2>
          <p>{profile.availability}</p>
          <div className="hero-actions">
            <ResumeLink />
            <Link className="button button-ghost" href="/projects">
              View my work <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <AvailabilityDetails />
      </section>
    </main>
  );
}
