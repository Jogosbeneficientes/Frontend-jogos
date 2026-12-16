'use client';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Clock3, Lock, RefreshCw } from 'lucide-react';
import { formatCurrency } from '@/shared/lib/format-currency';
import { useToast } from '@/presentation/providers/ToastProvider';

type Session = { id:string; name:string; description:string; card_price:number; board_size:number; draw_date:string; draw_time:string; image:string; prizes:string; rules:string; status:string; cards:{card_number:number;status:string;participant_token:string}[] };
export function BingoDetails({ id }: { id:string }) {
  const toast=useToast(); const [session,setSession]=useState<Session|null>(null); const [selected,setSelected]=useState<number[]>([]);
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [loading,setLoading]=useState(false); const [token,setToken]=useState('');
  useEffect(()=>{ let t=localStorage.getItem('bingo-participant-token'); if(!t){t=crypto.randomUUID();localStorage.setItem('bingo-participant-token',t)} setToken(t); },[]);
  const refresh=useCallback(async()=>{try{const r=await fetch(`/api/bingo/${id}`,{cache:'no-store'});const d=await r.json();if(!r.ok)throw new Error(d.error);setSession(d);}catch(e){toast.error(e instanceof Error?e.message:'Erro ao carregar bingo.')}},[id,toast]);
  useEffect(()=>{refresh();const t=setInterval(refresh,3000);return()=>clearInterval(t)},[refresh]);
  const occupied=useMemo(()=>new Map((session?.cards||[]).filter(c=>c.status!=='expired').map(c=>[c.card_number,c])),[session]);
  const own=(n:number)=>occupied.get(n)?.participant_token===token;
  useEffect(()=>{setSelected(current=>current.filter(n=>!occupied.has(n)));},[occupied]);
  const available=(n:number)=>!occupied.has(n);
  const toggle=(n:number)=>{if(!available(n))return;setSelected(v=>v.includes(n)?v.filter(x=>x!==n):[...v,n])};
  async function confirm(){if(!session||!selected.length||!name.trim()||!email.includes('@')){toast.error('Informe nome, e-mail e selecione pelo menos um cartão.');return}setLoading(true);try{const r=await fetch('/api/bingo/reserve',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bingoId:id,numbers:selected,participantName:name,email,participantToken:token})});const d=await r.json();if(!r.ok)throw new Error(d.error);setSelected([]);toast.success('Cartões reservados e vinculados à sua participação.');await refresh()}catch(e){toast.error(e instanceof Error?e.message:'Não foi possível reservar. Atualize a disponibilidade.');await refresh()}finally{setLoading(false)}}
  if(!session)return <div className="state-message"><RefreshCw className="spin"/><h2>Carregando bingo…</h2></div>;
  const availableCount=Array.from({length:session.board_size},(_,i)=>i+1).filter(available).length;
  const price=Number(session.card_price);
  return <><Link href="/bingo" className="back-link"><ArrowLeft size={16}/> Voltar para bingos</Link>
    <div className="bingo-detail-banner"><img src={session.image||'/images/casa-sao-domingos-savio.png'} alt=""/><div><span className="eyebrow">BINGO BENEFICENTE</span><h1>{session.name}</h1><p>{session.description}</p><b>{formatCurrency(price)} por cartão</b><small><Clock3 size={14}/> Sorteio: {session.draw_date} às {session.draw_time}</small></div></div>
    <div className="bingo-live-stats"><div><b>{availableCount}</b><span>Disponíveis</span></div><div><b>{session.board_size-availableCount}</b><span>Reservados</span></div><div><b>{selected.length}</b><span>Na sua seleção</span></div></div>
    <div className="bingo-detail-layout"><section className="bingo-detail-card"><div className="bingo-detail-head"><div><span className="card-kicker">ESCOLHA SEUS CARTÕES</span><h2>Cartões do bingo</h2><p>Atualização automática da disponibilidade a cada 3 segundos.</p></div></div>
      <div className="bingo-legend"><span><i className="free"/> Disponível</span><span><i className="mine"/> Selecionado</span><span><i className="blocked"/> Ocupado</span></div>
      <div className="bingo-board bingo-number-board">{Array.from({length:session.board_size},(_,i)=>i+1).map(n=>{const isMine=selected.includes(n),isOwn=own(n),isFree=available(n);return <button key={n} disabled={!isFree} aria-label={`Cartão ${n}: ${isMine?'selecionado':isOwn?'reservado por você':isFree?'disponível':'ocupado'}`} className={`bingo-number ${isMine?'chosen':isOwn?'confirmed':!isFree?'unavailable':''}`} onClick={()=>toggle(n)}>{n}{isOwn?<Check size={12}/>:!isFree?<Lock size={11}/>:null}</button>})}</div>
      <p className="muted">Cartões reservados por você permanecem associados à sua participação. Os ocupados não podem ser selecionados.</p>
      {session.prizes&&<div className="bingo-extra"><h3>Prêmios</h3><p>{session.prizes}</p></div>}{session.rules&&<div className="bingo-extra"><h3>Regras</h3><p>{session.rules}</p></div>}
    </section><aside className="selection-card"><h3>Resumo da participação</h3><p className="muted">Revise os cartões antes de confirmar.</p>
      <div className="bingo-summary-row"><span>Cartões selecionados</span><b>{selected.length}</b></div><div className="bingo-summary-row"><span>Valor individual</span><b>{formatCurrency(price)}</b></div><div className="selection-total"><span>Valor total</span><b>{formatCurrency(price*selected.length)}</b></div>
      {selected.length>0&&<div className="bingo-selected-list">{selected.slice().sort((a,b)=>a-b).map(n=><button key={n} onClick={()=>toggle(n)} title={`Remover cartão ${n}`}>{n} ×</button>)}</div>}
      <label className="form-label">Nome completo<input className="field-control" value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome"/></label><label className="form-label">E-mail<input className="field-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="voce@email.com"/></label>
      <button className="btn btn-primary full" disabled={!selected.length||loading||!token} onClick={confirm}>{loading?'Confirmando…':'Confirmar cartões'}</button><small className="demo-note">A confirmação reserva os cartões. Pagamento ainda não está integrado; a reserva não representa confirmação de pagamento.</small>
      <div className="bingo-confirmed-note"><Check size={15}/> Cartões com marca de confirmação já estão reservados para este participante.</div>
    </aside></div>
  </>;
}
