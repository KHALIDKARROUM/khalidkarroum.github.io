import { profile } from '@/data/profile';

const { internship } = profile;

export const availabilityRows = [
  { label: 'Preferred start', value: internship.startDate },
  { label: 'Duration', value: internship.duration },
  { label: 'Target roles', value: internship.targetRoles.join(' · ') },
  {
    label: 'Remote work',
    value:
      internship.remote === undefined
        ? 'To discuss'
        : internship.remote
          ? 'Open to remote work'
          : 'On-site preferred',
  },
  {
    label: 'Relocation',
    value:
      internship.relocation === undefined
        ? 'To discuss'
        : internship.relocation
          ? 'Open to relocation'
          : 'Based in Skhirate / Rabat',
  },
];

export function AvailabilityDetails() {
  return (
    <dl className="availability-details" aria-label="Internship availability">
      {availabilityRows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
