'use client';

import { ShieldCheck } from 'lucide-react';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { CardGridSkeleton, StateMessage } from '@/presentation/components/ui/StateViews';
import { useFundraisers } from '@/presentation/hooks/use-fundraisers';
import { FundraiserCard } from './FundraiserCard';

export function FundraisersView() {
  const { data: fundraisers, loading, error } = useFundraisers();

  return (
    <>
      <PageHeading
        eyebrow="SUA AJUDA É IMPORTANTE"
        title="Vaquinhas solidárias"
        description="Escolha uma campanha cadastrada no servidor e contribua com o valor que quiser."
      />
      <div className="notice-line">
        <ShieldCheck size={18} />
        <span>O valor arrecadado é atualizado pelo backend após a confirmação do pagamento.</span>
      </div>

      {loading ? (
        <CardGridSkeleton />
      ) : error ? (
        <StateMessage kind="error" title="Não foi possível carregar as vaquinhas." />
      ) : fundraisers && fundraisers.length > 0 ? (
        <div className="raffle-grid">
          {fundraisers.map((f) => <FundraiserCard key={f.id} fundraiser={f} />)}
        </div>
      ) : (
        <StateMessage kind="empty" title="Nenhuma vaquinha disponível no servidor." />
      )}
    </>
  );
}
