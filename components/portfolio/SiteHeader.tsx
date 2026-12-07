'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { ThemeToggle } from './ThemeToggle';

const navigation = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/#contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${profile.name}, home`}
          onClick={close}
        >
          <span className="avatar avatar-small" aria-hidden="true">
            KK
          </span>
          {profile.name}
        </Link>
        <nav
          id="site-navigation"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          {profile.resume.available && (
            <a
              className="button button-primary header-cv"
              href={profile.resume.path}
              download="Khalid-Karroum-CV.pdf"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          )}
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
