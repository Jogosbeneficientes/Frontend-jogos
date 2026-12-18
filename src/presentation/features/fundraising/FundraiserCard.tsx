import Link from 'next/link';
import { CalendarDays, ChevronRight, HandHeart } from 'lucide-react';
import { isClosed } from '@/domain/entities/campaign-dates';
import { fundraiserProgress, type Fundraiser } from '@/domain/entities/fundraiser';
import { formatCurrency } from '@/shared/lib/format-currency';
import { formatDate } from '@/shared/lib/date';
import { ProgressBar } from '@/presentation/components/ui/ProgressBar';

export function FundraiserCard({ fundraiser }: { fundraiser: Fundraiser }) {
  const closed = isClosed(fundraiser.closesAt) || fundraiser.purchasable === false;
  return (
    <article className="raffle-card">
      <div className="raffle-photo">
        <img src={fundraiser.image} alt={fundraiser.title} />
        <span>{closed ? 'ENCERRADA' : 'VAQUINHA SOLIDÁRIA'}</span>
      </div>
      <div className="raffle-content">
        <span className="card-kicker">META {formatCurrency(fundraiser.goal).toUpperCase()}</span>
        <h2>{fundraiser.title}</h2>
        <p className="clamp-3">{fundraiser.description}</p>
        <div className="card-facts">
          <span><CalendarDays size={13} /> {closed ? 'Encerrada em' : 'Encerra em'} {formatDate(fundraiser.closesAt)}</span>
        </div>
        <div className="raffle-meta">
          <span>Arrecadado</span>
          <b>{formatCurrency(fundraiser.raised)}</b>
        </div>
        <ProgressBar value={fundraiserProgress(fundraiser)} label={`da meta de ${formatCurrency(fundraiser.goal)}`} />
        <Link href={`/vaquinha/${fundraiser.id}`} className="btn btn-green full">
          <HandHeart size={16} /> Contribuir <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}
