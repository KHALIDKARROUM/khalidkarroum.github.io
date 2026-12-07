import { education } from '@/data/education';

export function EducationTimeline() {
  return (
    <ol
      className="education-timeline"
      aria-label="Education, most recent first"
    >
      {education.map((item) => (
        <li
          className={
            item.expected ? 'timeline-entry is-current' : 'timeline-entry'
          }
          key={item.id}
        >
          <p className="timeline-years">
            {item.startYear ? (
              <>
                {item.startYear}–{item.endYear}
                {item.expected && <span> expected</span>}
              </>
            ) : (
              'Earlier'
            )}
          </p>
          <div className="timeline-content">
            <h3>{item.degree}</h3>
            <p className="education-field">{item.field}</p>
            {item.institution && (
              <p className="education-institution">
                {item.institution}, {item.location}
              </p>
            )}
            {item.coursework.length > 0 && (
              <ul className="tech-tags plain-tags" aria-label="Coursework">
                {item.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
