import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="colophon">
      <div className="colophon-inner">
        <div className="colophon-grid">
          <p className="colophon-sign">
            Khalid Karroum
            <span>Data science &amp; machine learning, from Morocco.</span>
          </p>
          <nav aria-label="Footer navigation">
            <span className="label">Index</span>
            <Link href="/about">About</Link>
            <Link href="/projects">Work</Link>
            <Link href="/skills">Toolkit</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div>
            <span className="label">Elsewhere</span>
            <a href={profile.github}>
              GitHub <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a href={profile.linkedIn}>
              LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a href={profile.resume.path} target="_blank" rel="noopener noreferrer">
              CV (PDF) <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="colophon-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Set in Instrument Serif, Geist &amp; Geist Mono</span>
          <span>33.85° N · 7.03° W</span>
        </div>
      </div>
    </footer>
  );
}
