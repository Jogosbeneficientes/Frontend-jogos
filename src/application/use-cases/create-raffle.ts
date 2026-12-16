import { ValidationError } from '@/domain/errors';
import { DEFAULT_RAFFLE_IMAGE, type Raffle } from '@/domain/entities/raffle';
import type { RaffleWriter } from '@/domain/repositories/raffle-repository';
import { hasErrors } from '@/domain/validators/common';
import { validateRaffleInput, type RaffleInput } from '@/domain/validators/raffle';
import { todayISO } from '@/shared/lib/date';
import { generateId } from '@/shared/lib/slug';

export class CreateRaffleUseCase {
  constructor(private readonly writer: RaffleWriter) {}

  async execute(input: RaffleInput): Promise<Raffle> {
    const errors = validateRaffleInput(input, todayISO());
    if (hasErrors(errors)) throw new ValidationError('Revise os campos destacados.', errors);

    const raffle: Raffle = {
      id: generateId(input.title),
      name: input.title.trim(),
      prize: input.prize.trim(),
      prizeDetails: input.prizeDetails.trim(),
      description: input.description.trim(),
      price: input.price,
      image: input.image || DEFAULT_RAFFLE_IMAGE,
      sold: 0,
      total: input.total,
      closesAt: input.closesAt,
      drawInfo: input.drawInfo?.trim() || undefined,
      organizerContact: input.organizerContact?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };
    await this.writer.save(raffle);
    return raffle;
  }
}
