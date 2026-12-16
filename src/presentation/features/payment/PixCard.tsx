import { Loader2, QrCode, ShieldCheck } from 'lucide-react';
import type { PaymentCharge } from '@/domain/repositories/payment-gateway';

export type PixState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'not-configured'; message: string }
  | { status: 'error'; message: string }
  | { status: 'ready'; charge: PaymentCharge };

interface PixCardProps {
  state: PixState;
  canPay: boolean;
  onGenerate: () => void;
  onCopy: (code: string) => void;
}

export function PixCard({ state, canPay, onGenerate, onCopy }: PixCardProps) {
  const ready = state.status === 'ready' ? state.charge : null;

  return (
    <section className="pix-card">
      <div className="pix-title">
        <QrCode />
        <div>
          <h2>Pagamento via Pix</h2>
          <p>{ready ? 'Cobrança gerada' : 'Área de pagamento'}</p>
        </div>
      </div>

      <div className="qr-placeholder" aria-label={ready?.qrCodeUrl ? 'QR Code do Pix' : 'Ilustração de QR Code'}>
        {ready?.qrCodeUrl ? <img src={ready.qrCodeUrl} alt="QR Code do Pix" /> : <div className="qr-pattern" />}
      </div>
      <b className="pix-caption">{ready ? 'Escaneie ou copie o código' : 'QR Code demonstrativo'}</b>

      {ready?.pixCode ? (
        <div className="pix-code">
          <textarea readOnly value={ready.pixCode} rows={3} aria-label="Código Pix copia e cola" />
          <button type="button" className="btn btn-outline-dark" onClick={() => onCopy(ready.pixCode!)}>Copiar código</button>
        </div>
      ) : (
        <p>Enquanto o provedor de pagamento não estiver configurado, este QR Code é apenas ilustrativo e não recebe pagamentos.</p>
      )}

      {state.status === 'not-configured' && (
        <div className="inline-alert alert-info" role="status">
          <b>Pagamento ainda não configurado.</b> {state.message}
        </div>
      )}
      {state.status === 'error' && <div className="inline-alert alert-error" role="alert">{state.message}</div>}

      <button type="button" className="btn btn-primary full" disabled={!canPay || state.status === 'loading'} onClick={onGenerate}>
        {state.status === 'loading' ? <><Loader2 size={16} className="spin" /> Gerando…</> : 'Gerar pagamento Pix'}
      </button>

      <div className="security-note"><ShieldCheck size={18} /> Não informe dados bancários nesta demonstração.</div>
    </section>
  );
}
