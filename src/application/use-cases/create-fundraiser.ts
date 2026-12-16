import { ValidationError } from '@/domain/errors';
import { DEFAULT_FUNDRAISER_IMAGE, type Fundraiser } from '@/domain/entities/fundraiser';
import type { FundraiserWriter } from '@/domain/repositories/fundraiser-repository';
import { hasErrors } from '@/domain/validators/common';
import { validateFundraiserInput, type FundraiserInput } from '@/domain/validators/fundraiser';
import { todayISO } from '@/shared/lib/date';
import { generateId } from '@/shared/lib/slug';

export class CreateFundraiserUseCase {
  constructor(private readonly writer: FundraiserWriter) {}

  async execute(input: FundraiserInput): Promise<Fundraiser> {
    const errors = validateFundraiserInput(input, todayISO());
    if (hasErrors(errors)) throw new ValidationError('Revise os campos destacados.', errors);

    const fundraiser: Fundraiser = {
      id: generateId(input.title),
      title: input.title.trim(),
      image: input.image || DEFAULT_FUNDRAISER_IMAGE,
      description: input.description.trim(),
      purpose: input.purpose.trim(),
      goal: input.goal,
      raised: 0,
      closesAt: input.closesAt,
      createdAt: new Date().toISOString(),
    };
    await this.writer.save(fundraiser);
    return fundraiser;
  }
}
