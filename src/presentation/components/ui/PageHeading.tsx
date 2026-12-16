import type { ReactNode } from 'react';

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  /** Ação principal exibida no canto superior direito (ex.: "Criar nova rifa"). */
  action?: ReactNode;
}

export function PageHeading({ eyebrow, title, description, action }: PageHeadingProps) {
  const heading = (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
  if (!action) return heading;

  return (
    <div className="page-heading-bar">
      {heading}
      <div className="page-heading-action">{action}</div>
    </div>
  );
}
