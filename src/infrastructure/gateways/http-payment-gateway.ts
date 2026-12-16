import { PaymentNotConfiguredError } from '@/domain/errors';
import type { PaymentCharge, PaymentGateway, PaymentRequest } from '@/domain/repositories/payment-gateway';

/** Chama a rota do próprio Next.js (src/app/api/payments), onde ficam as credenciais. */
export class HttpPaymentGateway implements PaymentGateway {
  constructor(private readonly endpoint: string) {}

  async createCharge(request: PaymentRequest): Promise<PaymentCharge> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    const body: { message?: string } & Partial<PaymentCharge> = await response.json().catch(() => ({}));

    if (response.status === 501) {
      throw new PaymentNotConfiguredError(body.message ?? 'Integração de pagamento ainda não configurada.');
    }
    if (!response.ok) throw new Error(body.message ?? 'Não foi possível iniciar o pagamento.');
    return body as PaymentCharge;
  }
}
