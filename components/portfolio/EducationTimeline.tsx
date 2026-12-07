import { GraduationCap } from 'lucide-react';
import { education } from '@/data/education';

export function EducationTimeline() {
  return (
    <ol className="education-list" aria-label="Education, most recent first">
      {education.map((item) => (
        <li
          className={
            item.expected ? 'education-item is-current' : 'education-item'
          }
          key={item.id}
        >
          <span className="education-icon" aria-hidden="true">
            <GraduationCap size={18} />
          </span>
          <div className="education-content">
            <div className="education-head">
              <h3>{item.degree}</h3>
              {item.startYear && (
                <p className="education-years">
                  {item.startYear}–{item.endYear}
                  {item.expected && (
                    <span className="badge badge-green">In progress</span>
                  )}
                </p>
              )}
            </div>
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
