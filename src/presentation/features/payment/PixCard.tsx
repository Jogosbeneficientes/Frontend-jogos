import { Loader2, QrCode, ShieldCheck } from 'lucide-react';
import type { PaymentCharge } from '@/domain/repositories/payment-gateway';

export type PixState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'not-configured'; message: string }
  | { status: 'error'; message: string }
  | { status: 'ready'; charge: PaymentCharge; statusError?: string };

interface PixCardProps {
  state: PixState;
  canPay: boolean;
  cpf: string;
  cpfIsValid: boolean;
  onCpfChange: (value: string) => void;
  onGenerate: () => void;
  onCopy: (code: string) => void;
}

export function PixCard({ state, canPay, cpf, cpfIsValid, onCpfChange, onGenerate, onCopy }: PixCardProps) {
  const ready = state.status === 'ready' ? state.charge : null;
  const isPending = ready?.status === 'pendente';
  const canRetry = ready?.status === 'expirado' || ready?.status === 'cancelado';
  const statusLabel = ready
    ? {
        pendente: 'Aguardando pagamento',
        pago: 'Pagamento confirmado',
        expirado: 'Pix expirado',
        cancelado: 'Pedido cancelado',
        pago_apos_expiracao: 'Pagamento recebido após expiração',
      }[ready.status]
    : null;

  return (
    <section className="pix-card">
      <div className="pix-title">
        <QrCode />
        <div>
          <h2>Pagamento via Pix</h2>
          <p>{statusLabel ?? 'Área de pagamento'}</p>
        </div>
      </div>

      {isPending && (
        <>
          <div className="qr-placeholder" aria-label={ready?.qrCodeUrl ? 'QR Code do Pix' : 'Ilustração de QR Code'}>
            {ready?.qrCodeUrl ? <img src={ready.qrCodeUrl} alt="QR Code do Pix" /> : <div className="qr-pattern" />}
          </div>
          <b className="pix-caption">Escaneie ou copie o código</b>
        </>
      )}

      {isPending && ready ? (
        <div className="pix-code">
          <textarea readOnly value={ready.pixCode} rows={3} aria-label="Código Pix copia e cola" />
          <button type="button" className="btn btn-outline-dark" onClick={() => onCopy(ready.pixCode)}>Copiar código</button>
        </div>
      ) : !ready ? (
        <p>A cobrança será criada pelo servidor e o QR Code Pix será exibido aqui.</p>
      ) : (
        <div className={ready.status === 'pago' ? 'inline-alert alert-info' : 'inline-alert alert-error'} role="status">
          {statusLabel}
          {ready.status === 'pago_apos_expiracao' && '. Entre em contato com o suporte para confirmar sua participação.'}
        </div>
      )}
      {state.status === 'ready' && state.statusError && (
        <div className="inline-alert alert-error" role="alert">
          {state.statusError}
        </div>
      )}

      {state.status === 'not-configured' && (
        <div className="inline-alert alert-info" role="status">
          <b>Pagamento ainda não configurado.</b> {state.message}
        </div>
      )}
      {state.status === 'error' && <div className="inline-alert alert-error" role="alert">{state.message}</div>}

      {(!ready || canRetry) && (
        <label className="form-label">
          CPF do pagador
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={14}
            value={cpf}
            onChange={(event) => onCpfChange(event.target.value)}
            placeholder="000.000.000-00"
            aria-invalid={Boolean(cpf) && !cpfIsValid}
          />
          {Boolean(cpf) && !cpfIsValid && <small className="inline-alert alert-error">Informe um CPF válido.</small>}
        </label>
      )}
      {(!ready || canRetry) && <small className="demo-note">O CPF é obrigatório para o provedor processar a cobrança Pix.</small>}

      <button type="button" className="btn btn-primary full" disabled={!canPay || !cpfIsValid || state.status === 'loading' || (Boolean(ready) && !canRetry)} onClick={onGenerate}>
        {state.status === 'loading'
          ? <><Loader2 size={16} className="spin" /> Gerando…</>
          : canRetry
            ? 'Gerar novo pagamento Pix'
            : 'Gerar pagamento Pix'}
      </button>

      <div className="security-note"><ShieldCheck size={18} /> Confira o valor e o beneficiário no aplicativo do seu banco antes de pagar.</div>
    </section>
  );
}
