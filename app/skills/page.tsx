import type { Metadata } from 'next';
import { SkillsGrid } from '@/components/portfolio/SkillsGrid';

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Khalid Karroum’s skills in data science, machine learning, and development, each linked to the project that shows it.',
};

export default function SkillsPage() {
  return (
    <main id="main-content" className="inner-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Skills</h1>
        <p>
          Each skill links to the part of a case study where I used it. Items
          marked “Familiarity” are tools or topics I know but haven’t published
          a project with yet.
        </p>
      </header>
      <SkillsGrid />
    </main>
  );
}
