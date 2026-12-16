import type { ParticipationType } from '../entities/participation';

export interface PaymentRequest {
  type: ParticipationType;
  campaignId: string;
  description: string;
  amount: number;
  payer: { name: string; email: string };
}

export interface PaymentCharge {
  id: string;
  /** Código "copia e cola" do Pix, quando o provedor devolver. */
  pixCode?: string;
  qrCodeUrl?: string;
  expiresAt?: string;
}

/**
 * Porta de pagamento. A implementação real depende de provedor e credenciais
 * (ver src/app/api/payments/route.ts).
 */
export interface PaymentGateway {
  createCharge(request: PaymentRequest): Promise<PaymentCharge>;
}
