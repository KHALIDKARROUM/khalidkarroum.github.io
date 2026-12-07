import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { education } from '@/data/education';
import { languages, profile } from '@/data/profile';
import { projects } from '@/data/projects';

/**
 * The hero's profile summary, laid out like an ML model card
 * (intended use, training, evaluation, limitations).
 */
export function ModelCard() {
  const [master] = education;
  const rows: { term: string; detail: ReactNode }[] = [
    {
      term: 'Intended use',
      detail: (
        <>
          PFE internship of {profile.internship.duration} from{' '}
          {profile.internship.startDate}, in{' '}
          {profile.internship.targetRoles
            .map((role, index, all) =>
              index === all.length - 1
                ? `or ${role.toLowerCase()}`
                : role.toLowerCase(),
            )
            .join(', ')}
          .
        </>
      ),
    },
    {
      term: 'Training',
      detail: (
        <>
          {master.degree}, {master.field}
          <span>
            {master.institution},{' '}
            <span className="nowrap">
              {master.startYear}–{master.endYear}
            </span>
          </span>
        </>
      ),
    },
    {
      term: 'Fine-tuning',
      detail: (
        <>
          Completed internship building{' '}
          <Link href="/projects/price-monitor">Price Monitor</Link>, an
          energy-price monitoring and forecasting app.
        </>
      ),
    },
    {
      term: 'Evaluated on',
      detail: (
        <>
          <Link href="/projects">{projects.length} projects</Link>, each with
          its method, results and limits written down.
        </>
      ),
    },
    {
      term: 'Languages',
      detail: languages
        .map((language) =>
          language.level === 'Native'
            ? `${language.name} (native)`
            : `${language.name} ${language.level}`,
        )
        .join(', '),
    },
    {
      term: 'Known limitations',
      detail:
        'Insists on beating a simple baseline before shipping a complex model.',
    },
  ];

  return (
    <aside className="model-card" aria-labelledby="model-card-title">
      <div className="model-card-head">
        <h2 id="model-card-title">Model card</h2>
        <p className="model-card-status">
          <span className="status-dot" aria-hidden="true" />
          Available {profile.internship.startDate}
        </p>
      </div>
      <dl>
        {rows.map((row, index) => (
          <div key={row.term} style={{ '--row': index } as CSSProperties}>
            <dt>{row.term}</dt>
            <dd>{row.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="model-card-foot">Deployed in {profile.location}</p>
    </aside>
  );
}
