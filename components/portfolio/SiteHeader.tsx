'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { SiteConsole } from './SiteConsole';
import { ThemeToggle } from './ThemeToggle';

const navigation = [
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Toolkit', href: '/skills' },
  { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${profile.name} — home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark-mark" aria-hidden="true">
            K<i>k</i>
          </span>
          <span className="wordmark-name">{profile.name}</span>
        </Link>
        <nav
          id="site-navigation"
          className={`masthead-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname?.startsWith(item.href) ? 'page' : undefined
              }
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-index" aria-hidden="true">
                0{index + 1}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="masthead-actions">
          <span className="masthead-status">
            <i aria-hidden="true" /> Open to PFE · Feb 2027
          </span>
          <SiteConsole onOpen={() => setMenuOpen(false)} />
          <ThemeToggle />
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
