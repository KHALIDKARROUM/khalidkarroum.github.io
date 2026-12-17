import type { Metadata } from 'next';
import { SkillsGrid } from '@/components/portfolio/SkillsGrid';

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Khalid Karroum’s skills in data science, machine learning, and development.',
};

export default function SkillsPage() {
  return (
    <main id="main-content" className="page" tabIndex={-1}>
      <header className="page-head">
        <p className="section-mark">
          <span>§03</span> Toolkit
        </p>
        <h1>
          Tools are cheap. <em>Knowing when to use them</em> isn’t.
        </h1>
        <p className="page-lede">
          Grouped by what they’re for. Items marked ↗ or underlined link to the exact
          case-study section where they were used; the rest are familiarity.
        </p>
      </header>
      <SkillsGrid detailed />
    </main>
  );
}
