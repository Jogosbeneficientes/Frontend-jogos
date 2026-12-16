'use client';

import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { RAFFLE_MAX_NUMBERS, RAFFLE_MIN_NUMBERS } from '@/domain/entities/raffle';
import { parseDecimal } from '@/shared/lib/parse-number';
import { ImageField } from '@/presentation/components/ui/ImageField';
import { TextAreaField, TextField } from '@/presentation/components/ui/form-fields';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { useCreateForm } from '@/presentation/hooks/use-create-form';
import { useToday } from '@/presentation/hooks/use-today';

const INITIAL = {
  title: '', image: '', description: '', prize: '', prizeDetails: '',
  price: '', total: '', closesAt: '', drawInfo: '', organizerContact: '',
};

export function RaffleForm() {
  const today = useToday();
  const { values, errors, saving, setField, handleSubmit } = useCreateForm({
    initial: INITIAL,
    successMessage: 'Rifa criada com sucesso! Ela já está na listagem.',
    redirectTo: '/rifas',
    submit: (v) =>
      container.createRaffle.execute({
        title: v.title,
        image: v.image,
        description: v.description,
        prize: v.prize,
        prizeDetails: v.prizeDetails,
        price: parseDecimal(v.price),
        total: parseDecimal(v.total),
        closesAt: v.closesAt,
        drawInfo: v.drawInfo,
        organizerContact: v.organizerContact,
      }),
  });

  return (
    <>
      <Link href="/rifas" className="back-link"><ArrowLeft size={16} /> Voltar para rifas</Link>
      <PageHeading
        eyebrow="NOVA CAMPANHA"
        title="Criar nova rifa"
        description="Preencha os dados abaixo. Ao salvar, a rifa aparece automaticamente na listagem."
      />

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <section className="form-section">
          <h2>Informações da rifa</h2>
          <div className="form-grid">
            <div className="span-2">
              <TextField name="title" label="Título da rifa" required maxLength={80} placeholder="Ex.: Rifa Solidária de Natal"
                value={values.title} onChange={(e) => setField('title', e.target.value)} error={errors.title} />
            </div>
            <div className="span-2">
              <TextAreaField name="description" label="Descrição" required maxLength={600} placeholder="Conte para as pessoas sobre a campanha."
                value={values.description} onChange={(e) => setField('description', e.target.value)} error={errors.description} />
            </div>
            <div className="span-2">
              <ImageField name="image" label="Imagem de divulgação" value={values.image} onChange={(v) => setField('image', v)}
                hint="Opcional. Se não enviar, usamos uma imagem padrão. A foto é reduzida automaticamente." />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2>Prêmio</h2>
          <div className="form-grid">
            <TextField name="prize" label="Prêmio" required maxLength={80} placeholder="Ex.: Bicicleta"
              value={values.prize} onChange={(e) => setField('prize', e.target.value)} error={errors.prize} />
            <TextField name="drawInfo" label="Como será o sorteio" maxLength={300} placeholder="Ex.: Loteria Federal, dia 20/03"
              hint="Opcional." value={values.drawInfo} onChange={(e) => setField('drawInfo', e.target.value)} error={errors.drawInfo} />
            <div className="span-2">
              <TextAreaField name="prizeDetails" label="Informações sobre o prêmio" required maxLength={600}
                placeholder="Modelo, estado, como será a entrega…" rows={3}
                value={values.prizeDetails} onChange={(e) => setField('prizeDetails', e.target.value)} error={errors.prizeDetails} />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2>Números e prazo</h2>
          <div className="form-grid cols-3">
            <TextField name="price" label="Valor de cada número (R$)" required inputMode="decimal" placeholder="10,00"
              value={values.price} onChange={(e) => setField('price', e.target.value)} error={errors.price} />
            <TextField name="total" label="Quantidade de números" required type="number" min={RAFFLE_MIN_NUMBERS} max={RAFFLE_MAX_NUMBERS} step={1} placeholder="100"
              hint={`De ${RAFFLE_MIN_NUMBERS} a ${RAFFLE_MAX_NUMBERS}.`}
              value={values.total} onChange={(e) => setField('total', e.target.value)} error={errors.total} />
            <TextField name="closesAt" label="Data de encerramento" required type="date" min={today || undefined}
              value={values.closesAt} onChange={(e) => setField('closesAt', e.target.value)} error={errors.closesAt} />
            <div className="span-3">
              <TextField name="organizerContact" label="Contato do organizador" maxLength={120} placeholder="Telefone, WhatsApp ou e-mail"
                hint="Opcional." value={values.organizerContact} onChange={(e) => setField('organizerContact', e.target.value)} error={errors.organizerContact} />
            </div>
          </div>
        </section>

        <div className="form-actions">
          <Link href="/rifas" className="btn btn-outline-dark">Cancelar</Link>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <Save size={16} /> {saving ? 'Salvando…' : 'Salvar rifa'}
          </button>
        </div>
        <small className="demo-note">Os dados ficam salvos neste navegador até que um servidor seja conectado.</small>
      </form>
    </>
  );
}
