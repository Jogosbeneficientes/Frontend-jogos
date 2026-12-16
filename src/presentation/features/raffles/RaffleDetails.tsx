'use client';

import Link from 'next/link';
import { ArrowLeft, CalendarDays, ChevronRight, Info, Phone } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { isClosed } from '@/domain/entities/campaign-dates';
import { isNumberAvailable, listRaffleNumbers, raffleTotalPrice, type Raffle } from '@/domain/entities/raffle';
import { formatCurrency } from '@/shared/lib/format-currency';
import { formatDate } from '@/shared/lib/date';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { DetailSkeleton } from '@/presentation/components/ui/StateViews';
import { useRaffle } from '@/presentation/hooks/use-raffles';
import { RaffleNotFound } from './RaffleNotFound';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useNumberSelection } from '@/presentation/hooks/use-number-selection';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';

/** Carrega a rifa pelo id da URL e mostra carregamento / não encontrada. */
export function RaffleDetailsLoader({ id }: { id: string }) {
  const { data: raffle, loading } = useRaffle(id);
  if (loading) return <DetailSkeleton />;
  if (!raffle) return <RaffleNotFound />;
  return <RaffleDetails raffle={raffle} />;
}

export function RaffleDetails({ raffle }: { raffle: Raffle }) {
  const { selected, toggle, isSelected } = useNumberSelection();
  const form = useParticipantForm();
  const checkout = useCheckout();
  const closed = isClosed(raffle.closesAt);

  const numberClass = (n: number) =>
    !isNumberAvailable(raffle, n) || closed ? 'number unavailable' : isSelected(n) ? 'number selected' : 'number';

  return (
    <>
      <Link href="/rifas" className="back-link"><ArrowLeft size={16} /> Voltar para rifas</Link>
      <PageHeading
        eyebrow="DETALHES DA RIFA"
        title={raffle.name}
        description="Confira as informações e escolha seus números para participar."
      />
      <div className="detail-layout">
        <article className="detail-card">
          <img className="detail-prize-image" src={raffle.image} alt={raffle.prize} />
          <div className="detail-body">
            <span className="card-kicker">PRÊMIO DA CAMPANHA</span>
            <h2>{raffle.prize}</h2>
            <p>{raffle.description}</p>
            <div className="detail-facts">
              <span><b>{formatCurrency(raffle.price)}</b><small>Por número</small></span>
              <span><b>{raffle.total}</b><small>Números disponíveis no modelo</small></span>
              <span><b>{formatDate(raffle.closesAt)}</b><small>{closed ? 'Encerrada em' : 'Encerra em'}</small></span>
            </div>
            <ul className="detail-extra">
              <li><Info size={14} /><span><b>Sobre o prêmio:</b> {raffle.prizeDetails}</span></li>
              {raffle.drawInfo && <li><CalendarDays size={14} /><span><b>Sorteio:</b> {raffle.drawInfo}</span></li>}
              {raffle.organizerContact && <li><Phone size={14} /><span><b>Contato:</b> {raffle.organizerContact}</span></li>}
            </ul>
          </div>
        </article>

        <aside className="selection-card">
          <h3>Escolha seus números</h3>
          <p className="muted">Selecione um ou mais números disponíveis.</p>
          <div className="number-grid">
            {listRaffleNumbers(raffle).map((n) => (
              <button
                key={n}
                type="button"
                disabled={!isNumberAvailable(raffle, n) || closed}
                aria-label={isNumberAvailable(raffle, n) ? `Selecionar número ${n}` : `Número ${n} indisponível no exemplo`}
                className={numberClass(n)}
                onClick={() => toggle(n)}
              >
                {String(n).padStart(2, '0')}
              </button>
            ))}
          </div>

          <div className="selection-total">
            <span>{selected.length} número(s) selecionado(s)</span>
            <b>{formatCurrency(raffleTotalPrice(raffle, selected.length))}</b>
          </div>

          {closed && <div className="inline-alert alert-error" role="alert">Esta rifa foi encerrada e não aceita novas participações.</div>}

          <ParticipantFields name={form.name} email={form.email} onNameChange={form.setName} onEmailChange={form.setEmail} />

          <button
            className="btn btn-primary full"
            disabled={closed || selected.length === 0 || !form.isValid}
            onClick={() => checkout(() => container.submitRaffleParticipation.execute({ raffle, numbers: selected, participant: form.participant }))}
          >
            Continuar para pagamento <ChevronRight size={16} />
          </button>
          <small className="demo-note">Demonstração: os números indisponíveis são dados de exemplo. A seleção não reserva números nem confirma participação oficial.</small>
        </aside>
      </div>
    </>
  );
}
