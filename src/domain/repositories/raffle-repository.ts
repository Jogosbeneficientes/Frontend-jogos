import type { Raffle } from '../entities/raffle';

export interface RaffleRepository {
  findAll(): Promise<Raffle[]>;
  findById(id: string): Promise<Raffle | null>;
}

export interface RaffleWriter {
  save(raffle: Raffle): Promise<void>;
}
