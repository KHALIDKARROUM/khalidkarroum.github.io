import type { ReactNode } from 'react';

type SectionHeadingProps = {
  title: string;
  id?: string;
  children?: ReactNode;
  action?: ReactNode;
};

export function SectionHeading({
  title,
  id,
  children,
  action,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      {action}
    </div>
  );
}
