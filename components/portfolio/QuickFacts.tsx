import { education } from '@/data/education';
import { languages, profile } from '@/data/profile';

/** The facts a recruiter checks first, in plain words. */
export function QuickFacts() {
  const [current] = education;
  const facts = [
    { term: 'Available from', detail: profile.internship.startDate },
    { term: 'Internship length', detail: profile.internship.duration },
    {
      term: 'Looking for',
      detail: profile.internship.targetRoles.join(', '),
    },
    { term: 'Based in', detail: profile.location },
    {
      term: 'Languages',
      detail: languages
        .map((language) =>
          language.level === 'Native'
            ? `${language.name} (native)`
            : `${language.name} (${language.level})`,
        )
        .join(', '),
    },
    {
      term: 'Degree',
      detail: `Master’s, ${current.field}, expected ${current.endYear}`,
    },
  ];

  return (
    <aside className="quick-facts" aria-labelledby="quick-facts-title">
      <h2 id="quick-facts-title">At a glance</h2>
      <dl>
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt>{fact.term}</dt>
            <dd>{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
