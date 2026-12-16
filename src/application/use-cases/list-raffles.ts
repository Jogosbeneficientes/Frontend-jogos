import type { Raffle } from '@/domain/entities/raffle';
import type { RaffleRepository } from '@/domain/repositories/raffle-repository';

export class ListRafflesUseCase {
  constructor(private readonly raffles: RaffleRepository) {}

  execute(): Promise<Raffle[]> {
    return this.raffles.findAll();
  }
}
