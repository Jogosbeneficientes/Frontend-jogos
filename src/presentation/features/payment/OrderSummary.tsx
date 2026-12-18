import Link from 'next/link';
import { CreditCard } from 'lucide-react';
import type { CampaignSummary } from '@/domain/entities/campaign-summary';
import { participationTypeLabel, type Participation } from '@/domain/entities/participation';
import { formatCurrency } from '@/shared/lib/format-currency';
import { CampaignCard } from './CampaignCard';

export function OrderSummary({ participation, campaign }: { participation: Participation | null; campaign?: CampaignSummary | null }) {
  return (
    <section className="payment-summary">
      <div className="payment-heading">
        <CreditCard />
        <div>
          <h2>Resumo do pedido</h2>
          <p>Confira os dados antes de continuar.</p>
        </div>
      </div>

      {participation ? (
        <>
          {campaign && <CampaignCard campaign={campaign} />}
          <div className="summary-line"><span>Tipo de participação</span><b>{participationTypeLabel[participation.type]}</b></div>
          <div className="summary-line"><span>Campanha</span><b>{participation.campaignName}</b></div>
          {participation.participantName && <div className="summary-line"><span>Participante</span><b>{participation.participantName}</b></div>}
          {participation.email && <div className="summary-line"><span>E-mail</span><b>{participation.email}</b></div>}
          {participation.numbers && participation.numbers.length > 0 && (
            <div className="summary-line"><span>Números selecionados</span><b>{participation.numbers.join(', ')}</b></div>
          )}
          {participation.cartelaIds && participation.cartelaIds.length > 0 && (
            <div className="summary-line"><span>Cartelas selecionadas</span><b>{participation.cartelaIds.join(', ')}</b></div>
          )}
          <div className="payment-total"><span>Valor total</span><b>{formatCurrency(participation.total)}</b></div>
          <div className="demo-note">
            Pedido preparado em {participation.createdAt ? new Date(participation.createdAt).toLocaleString('pt-BR') : 'esta sessão'}.
          </div>
        </>
      ) : (
        <div className="empty-payment">
          Nenhuma participação válida foi selecionada. <Link href="/rifas">Escolher uma rifa</Link> ou <Link href="/vaquinha">fazer uma contribuição</Link>.
        </div>
      )}

      <Link href="/inicio" className="back-home">Voltar ao início</Link>
    </section>
  );
}
