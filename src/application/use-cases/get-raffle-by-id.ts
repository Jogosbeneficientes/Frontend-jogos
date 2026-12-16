import type { Raffle } from '@/domain/entities/raffle';
import type { RaffleRepository } from '@/domain/repositories/raffle-repository';

export class GetRaffleByIdUseCase {
  constructor(private readonly raffles: RaffleRepository) {}

  execute(id: string): Promise<Raffle | null> {
    return this.raffles.findById(id);
  }
}
