import type { Fundraiser } from '../entities/fundraiser';

export interface FundraiserRepository {
  findAll(): Promise<Fundraiser[]>;
  findById(id: string): Promise<Fundraiser | null>;
}
