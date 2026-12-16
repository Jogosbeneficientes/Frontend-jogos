'use client';

import Link from 'next/link';
import { Plus, ShieldCheck } from 'lucide-react';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { CardGridSkeleton, StateMessage } from '@/presentation/components/ui/StateViews';
import { useRaffles } from '@/presentation/hooks/use-raffles';
import { RaffleCard } from './RaffleCard';

export function RafflesView() {
  const { data: raffles, loading, error } = useRaffles();

  return (
    <>
      <PageHeading
        eyebrow="PARTICIPE E CONCORRA"
        title="Rifas beneficentes"
        description="Escolha uma das rifas disponíveis e participe dessa ação solidária."
        action={<Link href="/rifas/nova" className="btn btn-primary btn-lg"><Plus size={16} /> Criar nova rifa</Link>}
      />
      <div className="notice-line">
        <ShieldCheck size={18} />
        <span>Ao participar, você apoia as iniciativas da Casa São Domingos Sávio.</span>
      </div>

      {loading ? (
        <CardGridSkeleton />
      ) : error ? (
        <StateMessage kind="error" title="Não foi possível carregar as rifas." />
      ) : raffles && raffles.length > 0 ? (
        <div className="raffle-grid">
          {raffles.map((raffle) => <RaffleCard key={raffle.id} raffle={raffle} />)}
        </div>
      ) : (
        <StateMessage kind="empty" title="Nenhuma rifa cadastrada ainda.">
          <Link href="/rifas/nova" className="btn btn-primary"><Plus size={16} /> Criar nova rifa</Link>
        </StateMessage>
      )}
    </>
  );
}
