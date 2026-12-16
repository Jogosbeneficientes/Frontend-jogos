'use client';

import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { parseDecimal } from '@/shared/lib/parse-number';
import { ImageField } from '@/presentation/components/ui/ImageField';
import { TextAreaField, TextField } from '@/presentation/components/ui/form-fields';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { useCreateForm } from '@/presentation/hooks/use-create-form';
import { useToday } from '@/presentation/hooks/use-today';

const INITIAL = { title: '', image: '', description: '', purpose: '', goal: '', closesAt: '' };

export function FundraiserForm() {
  const today = useToday();
  const { values, errors, saving, setField, handleSubmit } = useCreateForm({
    initial: INITIAL,
    successMessage: 'Vaquinha criada com sucesso! Ela já está na listagem.',
    redirectTo: '/vaquinha',
    submit: (v) =>
      container.createFundraiser.execute({
        title: v.title,
        image: v.image,
        description: v.description,
        purpose: v.purpose,
        goal: parseDecimal(v.goal),
        closesAt: v.closesAt,
      }),
  });

  return (
    <>
      <Link href="/vaquinha" className="back-link"><ArrowLeft size={16} /> Voltar para vaquinhas</Link>
      <PageHeading
        eyebrow="NOVA CAMPANHA"
        title="Criar vaquinha"
        description="Preencha os dados abaixo. Ao salvar, a vaquinha aparece automaticamente na listagem."
      />

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <section className="form-section">
          <h2>Informações da vaquinha</h2>
          <div className="form-grid">
            <div className="span-2">
              <TextField name="title" label="Nome da vaquinha" required maxLength={80} placeholder="Ex.: Reforma do refeitório"
                value={values.title} onChange={(e) => setField('title', e.target.value)} error={errors.title} />
            </div>
            <div className="span-2">
              <TextAreaField name="description" label="Descrição completa" required maxLength={800} rows={5}
                placeholder="Explique a campanha com detalhes."
                value={values.description} onChange={(e) => setField('description', e.target.value)} error={errors.description} />
            </div>
            <div className="span-2">
              <TextAreaField name="purpose" label="Finalidade da arrecadação" required maxLength={500} rows={3}
                placeholder="Para que o dinheiro arrecadado será usado?"
                value={values.purpose} onChange={(e) => setField('purpose', e.target.value)} error={errors.purpose} />
            </div>
            <div className="span-2">
              <ImageField name="image" label="Imagem de divulgação" value={values.image} onChange={(v) => setField('image', v)}
                hint="Opcional. Se não enviar, usamos a foto da instituição. A foto é reduzida automaticamente." />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2>Meta e prazo</h2>
          <div className="form-grid">
            <TextField name="goal" label="Meta de arrecadação (R$)" required inputMode="decimal" placeholder="5000,00"
              value={values.goal} onChange={(e) => setField('goal', e.target.value)} error={errors.goal} />
            <TextField name="closesAt" label="Data de encerramento" required type="date" min={today || undefined}
              value={values.closesAt} onChange={(e) => setField('closesAt', e.target.value)} error={errors.closesAt} />
          </div>
        </section>

        <div className="form-actions">
          <Link href="/vaquinha" className="btn btn-outline-dark">Cancelar</Link>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <Save size={16} /> {saving ? 'Salvando…' : 'Salvar vaquinha'}
          </button>
        </div>
        <small className="demo-note">Os dados ficam salvos neste navegador até que um servidor seja conectado.</small>
      </form>
    </>
  );
}
