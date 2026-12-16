'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CalendarDays, ChevronRight, Grid3X3, Plus, Users } from 'lucide-react';
import type { BingoSession } from '@/domain/entities/bingo-session';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function BingoView() {
  const [sessions, setSessions] = useState<BingoSession[]>([]);
  const [error, setError] = useState('');
  async function refresh() {
    try { const r = await fetch('/api/bingo', { cache: 'no-store' }); const data = await r.json(); if (!r.ok) throw new Error(data.error); setSessions(data); setError(''); }
    catch (e) { setError(e instanceof Error ? e.message : 'Não foi possível carregar os bingos.'); }
  }
  useEffect(() => { refresh(); const timer = setInterval(refresh, 5000); return () => clearInterval(timer); }, []);
  return <>
    <PageHeading eyebrow="DIVERSÃO COM PROPÓSITO" title="Bingos beneficentes" description="Encontre um bingo, escolha seus cartões e acompanhe a disponibilidade em tempo real." action={<Link href="/bingo/novo" className="btn btn-primary btn-lg"><Plus size={16}/> Criar novo bingo</Link>} />
    {error && <div className="inline-alert alert-info">{error} Configure o banco de dados para habilitar o cadastro e as reservas compartilhadas.</div>}
    <div className="bingo-intro"><div><span className="eyebrow light">BINGO DA SOLIDARIEDADE</span><h2>Uma cartela, muitas possibilidades de ajudar.</h2><p>Os cartões são compartilhados entre os participantes. A disponibilidade é atualizada automaticamente.</p></div><Grid3X3 size={64}/></div>
    <div className="inline-alert alert-info">Bingo de demonstração disponível para testes. Você pode abrir a sessão, selecionar cartões e simular uma reserva; os dados de teste ficam temporariamente em memória.</div>
    <div className="bingo-catalog">
      {sessions.map(s => <article className="session-card bingo-list-card" key={s.id}>
        <img className="bingo-cover" src={s.image || '/images/casa-sao-domingos-savio.png'} alt={`Divulgação: ${s.name}`}/>
        <div className="bingo-list-content"><div className="session-top"><span>SESSÃO BENEFICENTE</span><b className={`bingo-status ${s.status === 'Aberto' ? 'open' : ''}`}>{s.status}</b></div>
        <h3>{s.name}</h3><p>{s.description}</p>
        <div className="bingo-facts"><span><CalendarDays size={14}/> {s.drawDate || s.dateLabel} às {s.drawTime || '—'}</span><span><Users size={14}/> {s.availableCount ?? s.boardSize} de {s.boardSize} disponíveis</span></div>
        <div className="session-price"><small>Valor por cartão</small><b>{formatCurrency(s.cardPrice)}</b></div>
        <Link href={`/bingo/${s.id}`} className="btn btn-primary full">Participar do bingo <ChevronRight size={16}/></Link></div>
      </article>)}
    </div>
    {!sessions.length && !error && <div className="state-message state-empty"><Grid3X3 size={30}/><h2>Nenhum bingo cadastrado</h2><p>Crie o primeiro bingo para começar a receber participantes.</p><Link href="/bingo/novo" className="btn btn-primary">Criar novo bingo</Link></div>}
  </>;
}
