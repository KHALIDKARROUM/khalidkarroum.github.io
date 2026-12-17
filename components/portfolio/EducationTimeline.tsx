import { education } from '@/data/education';

export function EducationTimeline() {
  return (
    <ol className="ledger" aria-label="Education, most recent first">
      {education.map((item) => (
        <li className={item.expected ? 'is-current' : undefined} key={item.id}>
          <span className="ledger-years">
            {item.startYear ? (
              <>
                {item.startYear}–{item.endYear}
                {item.expected && <small>in progress</small>}
              </>
            ) : (
              '—'
            )}
          </span>
          <div>
            <h3>{item.degree}</h3>
            <p className="ledger-field">{item.field}</p>
            {item.institution && (
              <p className="ledger-where">
                {item.institution}, {item.location}
              </p>
            )}
            {item.coursework.length > 0 && (
              <p className="ledger-courses">{item.coursework.join(' · ')}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
