'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Clock3, Lock, RefreshCw } from 'lucide-react';
import type { BingoCard, BingoSession } from '@/domain/entities/bingo-session';
import { container } from '@/infrastructure/container';
import { formatCurrency } from '@/shared/lib/format-currency';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';

export function BingoDetails({ id }: { id: string }) {
  const [session, setSession] = useState<BingoSession | null>(null);
  const [cards, setCards] = useState<BingoCard[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const form = useParticipantForm();
  const checkout = useCheckout();

  const refresh = useCallback(async () => {
    try {
      const nextSession = await container.getBingoSessionById.execute(id);
      if (!nextSession) {
        setSession(null);
        setCards([]);
        setError('Bingo não encontrado.');
        return;
      }
      setSession(nextSession);
      const nextCards = nextSession.cartelas ?? [];
      setCards(nextCards);
      setSelectedIds((current) =>
        current.filter((cardId) => nextCards.some((card) => card.id === cardId && card.status === 'disponivel')),
      );
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as cartelas.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 4000);
    return () => clearInterval(timer);
  }, [refresh]);

  const availableIds = useMemo(
    () => new Set(cards.filter((card) => card.status === 'disponivel').map((card) => card.id)),
    [cards],
  );
  const toggle = (cardId: number) => {
    if (!session?.purchasable || !availableIds.has(cardId)) return;
    setSelectedIds((current) =>
      current.includes(cardId) ? current.filter((selected) => selected !== cardId) : [...current, cardId],
    );
  };

  if (loading && !session) {
    return <div className="state-message"><RefreshCw className="spin" /><h2>Carregando bingo…</h2></div>;
  }
  if (!session) {
    return (
      <div className="state-message state-error">
        <h2>Não foi possível abrir o bingo</h2>
        <p>{error || 'Bingo não encontrado.'}</p>
        <Link href="/bingo" className="btn btn-outline-dark">Voltar para bingos</Link>
      </div>
    );
  }

  const availableCount = availableIds.size;
  const total = session.cardPrice * selectedIds.length;

  return (
    <>
      <Link href="/bingo" className="back-link"><ArrowLeft size={16} /> Voltar para bingos</Link>
      <div className="bingo-detail-banner">
        <img src={session.image} alt="" />
        <div>
          <span className="eyebrow">BINGO BENEFICENTE</span>
          <h1>{session.name}</h1>
          <p>{session.description}</p>
          <b>{formatCurrency(session.cardPrice)} por cartela</b>
          <small><Clock3 size={14} /> Sorteio: {session.drawDate} às {session.drawTime}</small>
          {session.streamUrl && (
            <a href={session.streamUrl} target="_blank" rel="noreferrer">Acessar transmissão</a>
          )}
        </div>
      </div>
      {error && <div className="inline-alert alert-error" role="alert">{error}</div>}
      <div className="bingo-live-stats">
        <div><b>{availableCount}</b><span>Disponíveis</span></div>
        <div><b>{session.boardSize - availableCount}</b><span>Reservadas/vendidas</span></div>
        <div><b>{selectedIds.length}</b><span>Na sua seleção</span></div>
      </div>
      <div className="bingo-detail-layout">
        <section className="bingo-detail-card">
          <div className="bingo-detail-head">
            <div>
              <span className="card-kicker">ESCOLHA SUAS CARTELAS</span>
              <h2>Cartelas do bingo</h2>
              <p>A disponibilidade é atualizada automaticamente pelo servidor.</p>
            </div>
          </div>
          <div className="bingo-legend">
            <span><i className="free" /> Disponível</span>
            <span><i className="mine" /> Selecionada</span>
            <span><i className="blocked" /> Indisponível</span>
          </div>
          <div className="bingo-board bingo-number-board">
            {cards.map((card) => {
              const selected = selectedIds.includes(card.id);
              const available = card.status === 'disponivel';
              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={!available || !session.purchasable}
                  aria-label={`Cartela ${card.id}: ${selected ? 'selecionada' : available ? 'disponível' : 'indisponível'}`}
                  className={`bingo-number ${selected ? 'chosen' : !available ? 'unavailable' : ''}`}
                  onClick={() => toggle(card.id)}
                >
                  {card.id}
                  {selected ? <Check size={12} /> : !available ? <Lock size={11} /> : null}
                </button>
              );
            })}
          </div>
          {!session.purchasable && (
            <div className="inline-alert alert-info" role="status">As vendas deste bingo estão encerradas.</div>
          )}
        </section>
        <aside className="selection-card">
          <h3>Resumo da participação</h3>
          <p className="muted">Revise as cartelas antes de gerar o Pix.</p>
          <div className="bingo-summary-row"><span>Cartelas selecionadas</span><b>{selectedIds.length}</b></div>
          <div className="bingo-summary-row"><span>Valor individual</span><b>{formatCurrency(session.cardPrice)}</b></div>
          <div className="selection-total"><span>Valor total</span><b>{formatCurrency(total)}</b></div>
          {selectedIds.length > 0 && (
            <div className="bingo-selected-list">
              {selectedIds.slice().sort((a, b) => a - b).map((cardId) => (
                <button key={cardId} type="button" onClick={() => toggle(cardId)} title={`Remover cartela ${cardId}`}>
                  {cardId} ×
                </button>
              ))}
            </div>
          )}
          <ParticipantFields
            name={form.name}
            email={form.email}
            onNameChange={form.setName}
            onEmailChange={form.setEmail}
          />
          <button
            type="button"
            className="btn btn-primary full"
            disabled={!session.purchasable || !selectedIds.length || !form.isValid}
            onClick={() =>
              checkout(() =>
                container.submitBingoParticipation.execute({
                  session,
                  cartelaIds: selectedIds,
                  participant: form.participant,
                }),
              )
            }
          >
            Continuar para pagamento
          </button>
          <small className="demo-note">As cartelas serão reservadas pelo backend ao criar o pedido Pix.</small>
        </aside>
      </div>
    </>
  );
}
