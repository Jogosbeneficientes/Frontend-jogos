'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { useRouter } from 'next/navigation';
import { useToast } from '@/presentation/providers/ToastProvider';

export function BingoCreateForm() {
  const router = useRouter(); const toast = useToast();
  const [values, setValues] = useState({ name:'', image:'', description:'', cardPrice:'', boardSize:'100', drawDate:'', drawTime:'', prizes:'', rules:'' });
  const [saving,setSaving] = useState(false);
  const set = (key: keyof typeof values, value: string) => setValues(v => ({...v,[key]:value}));
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    try { const r=await fetch('/api/bingo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)}); const d=await r.json(); if(!r.ok) throw new Error(d.error); toast.success('Bingo cadastrado com sucesso.'); router.push('/bingo'); router.refresh(); }
    catch(err) { toast.error(err instanceof Error ? err.message : 'Não foi possível cadastrar.'); setSaving(false); }
  }
  return <><Link href="/bingo" className="back-link"><ArrowLeft size={16}/> Voltar para bingos</Link><PageHeading eyebrow="NOVA CAMPANHA" title="Criar novo bingo" description="Cadastre a sessão, defina os cartões e informe os detalhes do sorteio."/>
    <form className="form-card" onSubmit={submit}>
      <section className="form-section"><h2>Informações do bingo</h2><div className="form-grid">
        <label className="field"><span className="form-label">Nome do bingo *</span><input className="field-control" required maxLength={90} value={values.name} onChange={e=>set('name',e.target.value)} placeholder="Ex.: Bingo de Natal"/></label>
        <label className="field"><span className="form-label">Imagem de divulgação (URL)</span><input className="field-control" type="url" value={values.image} onChange={e=>set('image',e.target.value)} placeholder="https://..."/></label>
        <label className="field span-2"><span className="form-label">Descrição *</span><textarea className="field-control" required rows={4} value={values.description} onChange={e=>set('description',e.target.value)}/></label>
        <label className="field span-2"><span className="form-label">Prêmios</span><textarea className="field-control" rows={3} value={values.prizes} onChange={e=>set('prizes',e.target.value)} placeholder="Descreva os prêmios."/></label>
        <label className="field span-2"><span className="form-label">Regras do bingo</span><textarea className="field-control" rows={3} value={values.rules} onChange={e=>set('rules',e.target.value)}/></label>
      </div></section>
      <section className="form-section"><h2>Cartões e sorteio</h2><div className="form-grid">
        <label className="field"><span className="form-label">Valor por cartão (R$) *</span><input className="field-control" type="number" min="0.01" step="0.01" required value={values.cardPrice} onChange={e=>set('cardPrice',e.target.value)}/></label>
        <label className="field"><span className="form-label">Quantidade de cartões *</span><input className="field-control" type="number" min="1" max="10000" required value={values.boardSize} onChange={e=>set('boardSize',e.target.value)}/></label>
        <label className="field"><span className="form-label">Data do sorteio *</span><input className="field-control" type="date" required value={values.drawDate} onChange={e=>set('drawDate',e.target.value)}/></label>
        <label className="field"><span className="form-label">Horário do sorteio *</span><input className="field-control" type="time" required value={values.drawTime} onChange={e=>set('drawTime',e.target.value)}/></label>
      </div></section>
      <div className="form-actions"><Link href="/bingo" className="btn btn-outline-dark">Cancelar</Link><button className="btn btn-primary btn-lg" disabled={saving}><Save size={16}/>{saving?'Salvando…':'Cadastrar bingo'}</button></div>
    </form>
  </>;
}
