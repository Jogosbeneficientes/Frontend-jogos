import { ValidationError } from '@/domain/errors';
import { participationTypeLabel, type Participation } from '@/domain/entities/participation';
import type { PaymentCharge, PaymentGateway } from '@/domain/repositories/payment-gateway';

export class StartPaymentUseCase {
  constructor(private readonly gateway: PaymentGateway) {}

  execute(participation: Participation): Promise<PaymentCharge> {
    if (!(participation.total > 0)) throw new ValidationError('Valor inválido para pagamento.');

    return this.gateway.createCharge({
      type: participation.type,
      campaignId: participation.campaignId,
      description: `${participationTypeLabel[participation.type]} — ${participation.campaignName}`,
      amount: participation.total,
      payer: { name: participation.participantName, email: participation.email },
    });
  }
}
