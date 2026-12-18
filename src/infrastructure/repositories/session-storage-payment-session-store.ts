import type { Participation } from '@/domain/entities/participation';
import type { PaymentCharge } from '@/domain/repositories/payment-gateway';
import type { PaymentSessionStore } from '@/domain/repositories/payment-session-store';

const STORAGE_KEY = 'sessao-pagamento';
const PAYMENT_STATUSES: PaymentCharge['status'][] = [
  'pendente',
  'pago',
  'expirado',
  'cancelado',
  'pago_apos_expiracao',
];

interface StoredPaymentSession {
  participationKey: string;
  charge: PaymentCharge;
}

function participationKey(participation: Participation): string {
  return JSON.stringify([
    participation.type,
    participation.campaignId,
    participation.createdAt,
    participation.participantName,
    participation.email,
    participation.total,
    participation.numbers ?? [],
    participation.cartelaIds ?? [],
  ]);
}

function isPaymentCharge(value: unknown): value is PaymentCharge {
  if (typeof value !== 'object' || value === null) return false;
  const charge = value as Partial<PaymentCharge>;
  return typeof charge.id === 'string'
    && charge.id.length > 0
    && typeof charge.orderToken === 'string'
    && charge.orderToken.length > 0
    && typeof charge.status === 'string'
    && PAYMENT_STATUSES.includes(charge.status as PaymentCharge['status'])
    && typeof charge.pixCode === 'string'
    && charge.pixCode.length > 0
    && typeof charge.qrCodeUrl === 'string'
    && charge.qrCodeUrl.startsWith('data:image/png;base64,')
    && typeof charge.expiresAt === 'string'
    && !Number.isNaN(Date.parse(charge.expiresAt));
}

export class SessionStoragePaymentSessionStore implements PaymentSessionStore {
  save(participation: Participation, charge: PaymentCharge): void {
    const snapshot: StoredPaymentSession = {
      participationKey: participationKey(participation),
      charge,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  }

  get(participation: Participation): PaymentCharge | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const parsed: unknown = JSON.parse(raw);
      if (
        typeof parsed !== 'object'
        || parsed === null
        || !('participationKey' in parsed)
        || parsed.participationKey !== participationKey(participation)
        || !('charge' in parsed)
        || !isPaymentCharge(parsed.charge)
      ) {
        sessionStorage.removeItem(STORAGE_KEY);
        return null;
      }

      return parsed.charge;
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
  }
}
