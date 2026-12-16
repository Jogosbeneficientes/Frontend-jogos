'use client';

import Link from 'next/link';
import { Plus, ShieldCheck } from 'lucide-react';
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
        description="Escolha uma campanha e contribua com o valor que quiser. Toda ajuda é bem-vinda."
        action={<Link href="/vaquinha/nova" className="btn btn-primary btn-lg"><Plus size={16} /> Criar vaquinha</Link>}
      />
      <div className="notice-line">
        <ShieldCheck size={18} />
        <span>Valores de meta e arrecadação exibidos são demonstrativos até a integração com um provedor de pagamento.</span>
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
        <StateMessage kind="empty" title="Nenhuma vaquinha cadastrada ainda.">
          <Link href="/vaquinha/nova" className="btn btn-primary"><Plus size={16} /> Criar vaquinha</Link>
        </StateMessage>
      )}
    </>
  );
}
