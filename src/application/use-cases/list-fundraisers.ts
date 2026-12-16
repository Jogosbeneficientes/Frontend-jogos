import type { Fundraiser } from '@/domain/entities/fundraiser';
import type { FundraiserRepository } from '@/domain/repositories/fundraiser-repository';

export class ListFundraisersUseCase {
  constructor(private readonly fundraisers: FundraiserRepository) {}

  execute(): Promise<Fundraiser[]> {
    return this.fundraisers.findAll();
  }
}
