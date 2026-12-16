'use client';

import { useCallback, useEffect, useState } from 'react';
import { container } from '@/infrastructure/container';
import { PaymentNotConfiguredError, ValidationError } from '@/domain/errors';
import type { Participation } from '@/domain/entities/participation';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { useQuery } from '@/presentation/hooks/use-query';
import { useToast } from '@/presentation/providers/ToastProvider';
import { OrderSummary } from './OrderSummary';
import { PixCard, type PixState } from './PixCard';

export function PaymentView() {
  // undefined = ainda lendo o sessionStorage (evita divergência de hidratação)
  const [participation, setParticipation] = useState<Participation | null | undefined>(undefined);
  const [pix, setPix] = useState<PixState>({ status: 'idle' });
  const toast = useToast();

  useEffect(() => {
    setParticipation(container.getCurrentParticipation.execute());
  }, []);

  const { data: campaign } = useQuery(
    async () => (participation ? container.getCampaignSummary.execute(participation) : null),
    [participation],
  );

  const generate = useCallback(async () => {
    if (!participation) return;
    setPix({ status: 'loading' });
    try {
      const charge = await container.startPayment.execute(participation);
      setPix({ status: 'ready', charge });
      toast.success('Cobrança Pix gerada.');
    } catch (error) {
      if (error instanceof PaymentNotConfiguredError) setPix({ status: 'not-configured', message: error.message });
      else if (error instanceof ValidationError) setPix({ status: 'error', message: error.message });
      else setPix({ status: 'error', message: 'Não foi possível iniciar o pagamento. Tente novamente.' });
    }
  }, [participation, toast]);

  const copy = useCallback(
    (code: string) => {
      navigator.clipboard.writeText(code).then(
        () => toast.success('Código Pix copiado.'),
        () => toast.error('Não foi possível copiar. Selecione o código e copie manualmente.'),
      );
    },
    [toast],
  );

  return (
    <>
      <PageHeading
        eyebrow="FINALIZAÇÃO"
        title="Pagamento"
        description="Confira o resumo da sua participação e as orientações para concluir."
      />
      <div className="payment-layout">
        {participation !== undefined && <OrderSummary participation={participation} campaign={campaign} />}
        <PixCard state={pix} canPay={Boolean(participation)} onGenerate={generate} onCopy={copy} />
      </div>
    </>
  );
}
