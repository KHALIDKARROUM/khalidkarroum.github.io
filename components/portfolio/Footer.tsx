import Link from 'next/link';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-name">
          {profile.name}
          <span>{profile.location}</span>
        </p>
        <nav aria-label="Footer navigation">
          <Link href="/projects">Projects</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedIn}>LinkedIn</a>
        </nav>
        <p className="footer-note">
          © {new Date().getFullYear()} {profile.name}. Every result on this site
          is reported with its evaluation context.
        </p>
      </div>
    </footer>
  );
}
