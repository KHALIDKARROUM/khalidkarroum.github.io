import type { ReactNode } from 'react';

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  number?: string;
  id?: string;
  children?: ReactNode;
};

export function SectionHeading({
  label,
  title,
  number,
  id,
  children,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-mark">
        <span>§{number ?? ''}</span> {label}
      </p>
      <h2 id={id}>{title}</h2>
      {children}
    </div>
  );
}
