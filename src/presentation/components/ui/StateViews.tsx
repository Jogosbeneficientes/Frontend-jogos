import type { ReactNode } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';

/** Esqueleto de carregamento para grades de cards. */
export function CardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="raffle-grid" aria-busy="true" aria-label="Carregando">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-photo" />
          <div className="skeleton-body">
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-button" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="detail-layout" aria-busy="true" aria-label="Carregando">
      <div className="skeleton-card"><div className="skeleton skeleton-photo tall" /><div className="skeleton-body"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line short" /></div></div>
      <div className="skeleton-card"><div className="skeleton-body"><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line short" /><div className="skeleton skeleton-button" /></div></div>
    </div>
  );
}

export function StateMessage({ kind, title, children }: { kind: 'error' | 'empty'; title: string; children?: ReactNode }) {
  const Icon = kind === 'error' ? AlertCircle : Inbox;
  return (
    <div className={`state-message state-${kind}`} role={kind === 'error' ? 'alert' : undefined}>
      <Icon size={30} />
      <h2>{title}</h2>
      {children && <div className="state-actions">{children}</div>}
    </div>
  );
}
