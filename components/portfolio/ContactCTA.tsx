import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { GithubIcon, LinkedInIcon } from './BrandIcons';
import { ResumeLink } from './ResumeLink';

type ContactCTAProps = {
  headingLevel?: 1 | 2;
  children?: ReactNode;
};

export function ContactCTA({ headingLevel = 2, children }: ContactCTAProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';

  return (
    <section id="contact" className="sign-off" aria-labelledby="contact-title">
      <p className="section-mark">
        <span>§</span> Correspondence
      </p>
      <Heading id="contact-title" className="sign-off-title">
        Have a dataset that <em>won’t behave</em>? Let’s talk.
      </Heading>
      <a className="sign-off-email" href={`mailto:${profile.email}`}>
        {profile.email}
        <ArrowUpRight aria-hidden="true" />
      </a>
      <div className="sign-off-row">
        <div className="sign-off-note">{children}</div>
        <div className="sign-off-links">
          <a href={`tel:${profile.phone.number}`}>{profile.phone.display}</a>
          <a href={profile.linkedIn}>
            <LinkedInIcon size={15} /> LinkedIn
          </a>
          <a href={profile.github}>
            <GithubIcon size={15} /> GitHub
          </a>
          <ResumeLink />
        </div>
      </div>
    </section>
  );
}
