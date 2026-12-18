import React from 'react';
import Link from 'next/link';
import { CircleDollarSign, Grid3X3, HandHeart, Ticket } from 'lucide-react';
import type { PlatformSummary } from '@/domain/entities/platform-summary';
import { formatCurrency } from '@/shared/lib/format-currency';

interface HomeIndicatorsProps {
  summary: PlatformSummary | null;
}

export function HomeIndicators({ summary }: HomeIndicatorsProps) {
  if (!summary) {
    return (
      <section className="quick-stats" aria-label="Indicadores da plataforma">
        <div className="home-stats-unavailable" role="status">
          <span>
            <b>Indicadores indisponíveis</b>
            <small>Não foi possível carregar os dados agora. Tente novamente mais tarde.</small>
          </span>
        </div>
      </section>
    );
  }

  const indicators = [
    { icon: CircleDollarSign, label: 'Total arrecadado', value: formatCurrency(summary.totalArrecadado / 100) },
    { icon: Ticket, label: 'Rifas ativas', value: summary.rifasAtivas.toLocaleString('pt-BR') },
    { icon: Grid3X3, label: 'Bingos ativos', value: summary.bingosAtivos.toLocaleString('pt-BR') },
    { icon: HandHeart, label: 'Vaquinhas ativas', value: summary.vaquinhasAtivas.toLocaleString('pt-BR') },
  ];

  const destaque = summary.destaque;
  const percentual = destaque ? Math.min(100, Math.max(0, destaque.percentual)) : 0;

  return (
    <>
      <section className="quick-stats" aria-label="Indicadores da plataforma">
        {indicators.map(({ icon: Icon, label, value }) => (
          <div key={label} aria-label={`${label}: ${value}`}>
            <Icon aria-hidden="true" />
            <span><b>{value}</b><small>{label}</small></span>
          </div>
        ))}
      </section>

      {destaque && (
        <Link className="home-featured-campaign" href={`/vaquinha/${destaque.id}`}>
          <span className="eyebrow">VAQUINHA EM DESTAQUE</span>
          <b>{destaque.titulo}</b>
          <span
            className="home-featured-progress"
            role="progressbar"
            aria-label={`Progresso de ${destaque.titulo}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentual}
          >
            <span style={{ width: `${percentual}%` }} />
          </span>
          <small>{Math.round(destaque.percentual)}% da meta · Saiba mais</small>
        </Link>
      )}
    </>
  );
}
