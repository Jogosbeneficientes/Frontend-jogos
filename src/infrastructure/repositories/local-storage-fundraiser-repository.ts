import type { Fundraiser } from '@/domain/entities/fundraiser';
import type { FundraiserRepository, FundraiserWriter } from '@/domain/repositories/fundraiser-repository';
import { FUNDRAISER_SEEDS } from '../seeds/fundraisers';
import { LocalStorageCollection } from '../storage/local-storage-collection';

export class LocalStorageFundraiserRepository implements FundraiserRepository, FundraiserWriter {
  private readonly collection = new LocalStorageCollection<Fundraiser>('jb:fundraisers:v1', FUNDRAISER_SEEDS);

  async findAll(): Promise<Fundraiser[]> {
    return this.collection.readAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async findById(id: string): Promise<Fundraiser | null> {
    return this.collection.readAll().find((f) => f.id === id) ?? null;
  }

  async save(fundraiser: Fundraiser): Promise<void> {
    this.collection.append(fundraiser);
  }
}
