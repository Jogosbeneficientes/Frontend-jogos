import type { PaymentGateway, PaymentStatus } from '@/domain/repositories/payment-gateway';

export class GetPaymentStatusUseCase {
  constructor(private readonly gateway: PaymentGateway) {}

  execute(id: string, orderToken: string): Promise<PaymentStatus> {
    return this.gateway.getStatus(id, orderToken);
  }
}
