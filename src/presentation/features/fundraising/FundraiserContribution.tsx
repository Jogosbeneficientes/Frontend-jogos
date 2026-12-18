'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, ChevronRight, Target } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { isClosed } from '@/domain/entities/campaign-dates';
import { DEFAULT_DONATION, DONATION_PRESETS, isValidDonationAmount, resolveDonationAmount } from '@/domain/entities/donation';
import { fundraiserProgress, type Fundraiser } from '@/domain/entities/fundraiser';
import { formatDate } from '@/shared/lib/date';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { ProgressBar } from '@/presentation/components/ui/ProgressBar';
import { DetailSkeleton } from '@/presentation/components/ui/StateViews';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useFundraiser } from '@/presentation/hooks/use-fundraisers';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';
import { FundraiserNotFound } from './FundraiserNotFound';
import { TrustCard } from './TrustCard';

/** Carrega a vaquinha pelo id da URL: a campanha aberta é sempre a escolhida. */
export function FundraiserContributionLoader({ id }: { id: string }) {
  const { data: fundraiser, loading } = useFundraiser(id);
  if (loading) return <DetailSkeleton />;
  if (!fundraiser) return <FundraiserNotFound />;
  return <FundraiserContribution fundraiser={fundraiser} />;
}

export function FundraiserContribution({ fundraiser }: { fundraiser: Fundraiser }) {
  const [preset, setPreset] = useState<number>(DEFAULT_DONATION);
  const [custom, setCustom] = useState('');
  const form = useParticipantForm();
  const checkout = useCheckout();

  const closed = isClosed(fundraiser.closesAt) || fundraiser.purchasable === false;
  const amount = resolveDonationAmount(preset, custom);
  const amountIsValid = isValidDonationAmount(amount);
  const shownAmount = Number.isFinite(amount) ? amount : 0;

  return (
    <>
      <Link href="/vaquinha" className="back-link"><ArrowLeft size={16} /> Voltar para vaquinhas</Link>
      <PageHeading
        eyebrow="CONTRIBUIÇÃO"
        title={fundraiser.title}
        description="Confira os detalhes da campanha, escolha o valor e continue para o pagamento."
      />

      <div className="fundraising-layout">
        <article className="detail-card">
          <img className="detail-prize-image" src={fundraiser.image} alt={fundraiser.title} />
          <div className="detail-body">
            <span className="card-kicker">VAQUINHA SOLIDÁRIA</span>
            <h2>{fundraiser.title}</h2>
            <p>{fundraiser.description}</p>
            <div className="purpose-box"><b>Finalidade da arrecadação</b><p>{fundraiser.purpose}</p></div>
            <div className="detail-facts">
              <span><b>{formatCurrency(fundraiser.goal)}</b><small><Target size={10} /> Meta</small></span>
              <span><b>{formatCurrency(fundraiser.raised)}</b><small>Arrecadado</small></span>
              <span><b>{formatDate(fundraiser.closesAt)}</b><small><CalendarDays size={10} /> {closed ? 'Encerrada em' : 'Encerra em'}</small></span>
            </div>
            <ProgressBar value={fundraiserProgress(fundraiser)} label="da meta" />
            <small className="demo-note">A arrecadação é atualizada pelo backend após a confirmação do pagamento.</small>
          </div>
        </article>

        <div className="stack">
          <aside className="selection-card">
            <h3>Valor da contribuição</h3>
            <p className="muted">Selecione uma das opções ou informe outro valor.</p>

            <div className="amount-grid">
              {DONATION_PRESETS.map((value) => (
                <button
                  key={value}
                  type="button"
                  disabled={closed}
                  className={preset === value && !custom ? 'amount-choice active' : 'amount-choice'}
                  onClick={() => { setPreset(value); setCustom(''); }}
                >
                  {formatCurrency(value)}
                </button>
              ))}
            </div>

            <label className="form-label">
              Outro valor (R$)
              <input type="number" min="1" value={custom} disabled={closed} onChange={(e) => setCustom(e.target.value)} placeholder="Digite um valor" />
            </label>

            <ParticipantFields name={form.name} email={form.email} onNameChange={form.setName} onEmailChange={form.setEmail} />

            <h3 className="summary-title">Resumo da contribuição</h3>
            <div className="bingo-summary-row"><span>Vaquinha</span><b>{fundraiser.title}</b></div>
            <div className="bingo-summary-row"><span>Valor</span><b>{formatCurrency(shownAmount)}</b></div>
            <div className="donation-total">
              <span>Total a contribuir</span>
              <b>{formatCurrency(shownAmount)}</b>
            </div>

            {closed && <div className="inline-alert alert-error" role="alert">Esta vaquinha foi encerrada e não aceita novas contribuições.</div>}

            <button
              className="btn btn-primary full"
              disabled={closed || !amountIsValid || !form.isValid}
              onClick={() => checkout(() => container.submitDonation.execute({ fundraiser, amount, participant: form.participant }))}
            >
              Continuar para pagamento <ChevronRight size={16} />
            </button>
          </aside>
          <TrustCard />
        </div>
      </div>
    </>
  );
}
