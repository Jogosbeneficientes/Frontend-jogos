import type { Raffle } from '@/domain/entities/raffle';
import type { RaffleRepository, RaffleWriter } from '@/domain/repositories/raffle-repository';
import { RAFFLE_SEEDS } from '../seeds/raffles';
import { LocalStorageCollection } from '../storage/local-storage-collection';

export class LocalStorageRaffleRepository implements RaffleRepository, RaffleWriter {
  private readonly collection = new LocalStorageCollection<Raffle>('jb:raffles:v1', RAFFLE_SEEDS);

  async findAll(): Promise<Raffle[]> {
    // mais recentes primeiro
    return this.collection.readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async findById(id: string): Promise<Raffle | null> {
    return this.collection.readAll().find((raffle) => raffle.id === id) ?? null;
  }

  async save(raffle: Raffle): Promise<void> {
    this.collection.append(raffle);
  }
}
