'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { CalendarDays, ChevronRight, Grid3X3, Users } from 'lucide-react';
import type { BingoSession } from '@/domain/entities/bingo-session';
import { container } from '@/infrastructure/container';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function BingoView() {
  const [sessions, setSessions] = useState<BingoSession[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      setSessions(await container.listBingoSessions.execute());
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível carregar os bingos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 5000);
    return () => clearInterval(timer);
  }, [refresh]);

  return (
    <>
      <PageHeading
        eyebrow="DIVERSÃO COM PROPÓSITO"
        title="Bingos beneficentes"
        description="Encontre um bingo, escolha suas cartelas disponíveis e acompanhe a transmissão."
      />
      {error && <div className="inline-alert alert-error" role="alert">{error}</div>}
      <div className="bingo-intro">
        <div>
          <span className="eyebrow light">BINGO DA SOLIDARIEDADE</span>
          <h2>Uma cartela, muitas possibilidades de ajudar.</h2>
          <p>As cartelas e a disponibilidade são consultadas no servidor.</p>
        </div>
        <Grid3X3 size={64} />
      </div>
      {loading ? (
        <div className="state-message"><h2>Carregando bingos…</h2></div>
      ) : (
        <div className="bingo-catalog">
          {sessions.map((session) => (
            <article className="session-card bingo-list-card" key={session.id}>
              <img className="bingo-cover" src={session.image} alt={`Divulgação: ${session.name}`} />
              <div className="bingo-list-content">
                <div className="session-top">
                  <span>SESSÃO BENEFICENTE</span>
                  <b className={`bingo-status ${session.purchasable ? 'open' : ''}`}>{session.status}</b>
                </div>
                <h3>{session.name}</h3>
                <p>{session.description}</p>
                <div className="bingo-facts">
                  <span><CalendarDays size={14} /> {session.drawDate} às {session.drawTime}</span>
                  <span><Users size={14} /> {session.availableCount ?? 0} cartelas disponíveis</span>
                </div>
                <div className="session-price">
                  <small>Valor por cartela</small>
                  <b>{formatCurrency(session.cardPrice)}</b>
                </div>
                <Link href={`/bingo/${session.id}`} className="btn btn-primary full">
                  Participar do bingo <ChevronRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
      {!loading && !error && !sessions.length && (
        <div className="state-message state-empty">
          <Grid3X3 size={30} />
          <h2>Nenhum bingo com vendas abertas</h2>
          <p>Volte mais tarde para conferir as próximas sessões.</p>
        </div>
      )}
    </>
  );
}
