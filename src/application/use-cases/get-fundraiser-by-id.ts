import type { Fundraiser } from '@/domain/entities/fundraiser';
import type { FundraiserRepository } from '@/domain/repositories/fundraiser-repository';

export class GetFundraiserByIdUseCase {
  constructor(private readonly fundraisers: FundraiserRepository) {}

  execute(id: string): Promise<Fundraiser | null> {
    return this.fundraisers.findById(id);
  }
}
