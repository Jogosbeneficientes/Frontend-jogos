import Link from 'next/link';
import { CalendarDays, ChevronRight, Hash } from 'lucide-react';
import { isClosed } from '@/domain/entities/campaign-dates';
import { soldPercentage, type Raffle } from '@/domain/entities/raffle';
import { formatCurrency } from '@/shared/lib/format-currency';
import { formatDate } from '@/shared/lib/date';
import { ProgressBar } from '@/presentation/components/ui/ProgressBar';

export function RaffleCard({ raffle }: { raffle: Raffle }) {
  const closed = isClosed(raffle.closesAt) || raffle.purchasable === false;
  return (
    <article className="raffle-card">
      <div className="raffle-photo">
        <img src={raffle.image} alt={raffle.prize} />
        <span>{closed ? 'ENCERRADA' : 'RIFA BENEFICENTE'}</span>
      </div>
      <div className="raffle-content">
        <span className="card-kicker">PRÊMIO • {raffle.prize.toUpperCase()}</span>
        <h2>{raffle.name}</h2>
        <p className="clamp-3">{raffle.description}</p>
        <div className="card-facts">
          <span><CalendarDays size={13} /> Encerra em {formatDate(raffle.closesAt)}</span>
          <span><Hash size={13} /> {raffle.total} números</span>
        </div>
        <div className="raffle-meta">
          <span>Valor por número</span>
          <b>{formatCurrency(raffle.price)}</b>
        </div>
        <ProgressBar value={soldPercentage(raffle)} label="vendido" />
        <Link href={`/rifas/${raffle.id}`} className="btn btn-primary full">
          Ver detalhes da rifa <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}
