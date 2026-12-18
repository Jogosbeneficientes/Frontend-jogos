import type { Participation } from '../entities/participation';
import type { PaymentCharge } from './payment-gateway';

export interface PaymentSessionStore {
  save(participation: Participation, charge: PaymentCharge): void;
  get(participation: Participation): PaymentCharge | null;
}
