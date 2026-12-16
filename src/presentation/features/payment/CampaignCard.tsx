import Link from 'next/link';
import type { CampaignSummary } from '@/domain/entities/campaign-summary';
import { formatCurrency } from '@/shared/lib/format-currency';

export function CampaignCard({ campaign }: { campaign: CampaignSummary }) {
  return (
    <div className="campaign-card">
      {campaign.image && <img src={campaign.image} alt={campaign.title} />}
      <div>
        <span className="card-kicker">CAMPANHA ESCOLHIDA</span>
        <h3>{campaign.title}</h3>
        {campaign.description && <p className="clamp-3">{campaign.description}</p>}
        {campaign.goal !== undefined && (
          <small>Meta {formatCurrency(campaign.goal)} • Arrecadado {formatCurrency(campaign.raised ?? 0)}</small>
        )}
        <Link href={campaign.href} className="text-link">Ver campanha</Link>
      </div>
    </div>
  );
}
