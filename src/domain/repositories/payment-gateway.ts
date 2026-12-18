import type { ParticipationType } from '../entities/participation';

export interface PaymentRequest {
  type: ParticipationType;
  campaignId: string;
  /** Valor em centavos; obrigatório apenas para vaquinhas. */
  amount?: number;
  payer: { name: string; email: string; cpf: string };
  numbers?: number[];
  cartelaIds?: number[];
}

export interface PaymentCharge {
  id: string;
  orderToken: string;
  status: 'pendente' | 'pago' | 'expirado' | 'cancelado' | 'pago_apos_expiracao';
  /** Código "copia e cola" do Pix, quando o provedor devolver. */
  pixCode: string;
  qrCodeUrl: string;
  expiresAt: string;
}

export interface PaymentStatus {
  status: PaymentCharge['status'];
}

/** Porta HTTP para criar cobrança e receber os dados Pix emitidos pelo backend. */
export interface PaymentGateway {
  createCharge(request: PaymentRequest): Promise<PaymentCharge>;
  getStatus(id: string, orderToken: string): Promise<PaymentStatus>;
}
