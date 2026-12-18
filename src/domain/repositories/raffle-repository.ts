import type { Raffle } from '../entities/raffle';

export interface RaffleRepository {
  findAll(): Promise<Raffle[]>;
  findById(id: string): Promise<Raffle | null>;
}
