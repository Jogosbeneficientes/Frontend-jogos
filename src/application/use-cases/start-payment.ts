import { ValidationError } from '@/domain/errors';
import type { Participation } from '@/domain/entities/participation';
import type { PaymentCharge, PaymentGateway } from '@/domain/repositories/payment-gateway';
import { isValidCpf } from '@/domain/validators/participant';

export class StartPaymentUseCase {
  constructor(private readonly gateway: PaymentGateway) {}

  execute(participation: Participation, cpf: string): Promise<PaymentCharge> {
    if (!(participation.total > 0)) throw new ValidationError('Valor inválido para pagamento.');
    if (!isValidCpf(cpf)) throw new ValidationError('Informe um CPF válido para gerar o Pix.');

    return this.gateway.createCharge({
      type: participation.type,
      campaignId: participation.campaignId,
      ...(participation.type === 'donation'
        ? { amount: Math.round(participation.total * 100) }
        : {}),
      payer: { name: participation.participantName, email: participation.email, cpf },
      ...(participation.numbers ? { numbers: participation.numbers } : {}),
      ...(participation.cartelaIds ? { cartelaIds: participation.cartelaIds } : {}),
    });
  }
}
