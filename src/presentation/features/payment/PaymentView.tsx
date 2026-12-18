'use client';

import { useCallback, useEffect, useState } from 'react';
import { container } from '@/infrastructure/container';
import { PaymentNotConfiguredError, ValidationError } from '@/domain/errors';
import type { Participation } from '@/domain/entities/participation';
import { isValidCpf } from '@/domain/validators/participant';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { useQuery } from '@/presentation/hooks/use-query';
import { useToast } from '@/presentation/providers/ToastProvider';
import { OrderSummary } from './OrderSummary';
import { PixCard, type PixState } from './PixCard';

export function PaymentView() {
  // undefined = ainda lendo o sessionStorage (evita divergência de hidratação)
  const [participation, setParticipation] = useState<Participation | null | undefined>(undefined);
  const [pix, setPix] = useState<PixState>({ status: 'idle' });
  const [cpf, setCpf] = useState('');
  const toast = useToast();

  useEffect(() => {
    const current = container.getCurrentParticipation.execute();
    setParticipation(current);
    setPix(current
      ? (() => {
          const charge = container.paymentSessionStore.get(current);
          return charge ? { status: 'ready', charge } : { status: 'idle' };
        })()
      : { status: 'idle' });
  }, []);

  const { data: campaign } = useQuery(
    async () => (participation ? container.getCampaignSummary.execute(participation) : null),
    [participation],
  );

  const activeCharge = pix.status === 'ready' && pix.charge.status === 'pendente' ? pix.charge : null;

  useEffect(() => {
    if (!activeCharge) return;

    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      let result;
      try {
        result = await container.getPaymentStatus.execute(activeCharge.id, activeCharge.orderToken);
      } catch (error) {
        if (stopped) return;
        const message = error instanceof Error ? error.message : 'Não foi possível consultar o pagamento.';
        setPix((current) => current.status === 'ready' && current.charge.id === activeCharge.id
          ? { ...current, statusError: message }
          : current);
        timer = setTimeout(poll, 10_000);
        return;
      }

      if (stopped || !participation) return;
      const charge = { ...activeCharge, status: result.status };
      let statusError: string | undefined;
      try {
        container.paymentSessionStore.save(participation, charge);
      } catch {
        statusError = 'Não foi possível salvar o estado do pagamento nesta sessão.';
      }
      setPix((current) => current.status === 'ready' && current.charge.id === activeCharge.id
        ? { status: 'ready', charge, ...(statusError ? { statusError } : {}) }
        : current);
      if (result.status === 'pendente') timer = setTimeout(poll, 5_000);
    };

    timer = setTimeout(poll, 4_000);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [activeCharge?.id, activeCharge?.orderToken, activeCharge?.status]);

  const generate = useCallback(async () => {
    if (!participation) return;
    setPix({ status: 'loading' });
    try {
      const charge = await container.startPayment.execute(participation, cpf);
      let statusError: string | undefined;
      try {
        container.paymentSessionStore.save(participation, charge);
      } catch {
        statusError = 'Não foi possível salvar o pagamento nesta sessão. Se sair desta página, a cobrança poderá não ser restaurada.';
      }
      setPix({ status: 'ready', charge, ...(statusError ? { statusError } : {}) });
      toast.success('Cobrança Pix gerada.');
    } catch (error) {
      if (error instanceof PaymentNotConfiguredError) setPix({ status: 'not-configured', message: error.message });
      else if (error instanceof ValidationError) setPix({ status: 'error', message: error.message });
      else setPix({ status: 'error', message: error instanceof Error ? error.message : 'Não foi possível iniciar o pagamento.' });
    }
  }, [participation, cpf, toast]);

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
        <PixCard
          state={pix}
          canPay={Boolean(participation)}
          cpf={cpf}
          cpfIsValid={isValidCpf(cpf)}
          onCpfChange={setCpf}
          onGenerate={generate}
          onCopy={copy}
        />
      </div>
    </>
  );
}
