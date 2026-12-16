import { ValidationError } from '@/domain/errors';
import { isClosed } from '@/domain/entities/campaign-dates';
import { isNumberAvailable, raffleTotalPrice, type Raffle } from '@/domain/entities/raffle';
import type { Participation } from '@/domain/entities/participation';
import type { ParticipationWriter } from '@/domain/repositories/participation-store';
import { isValidParticipant, type ParticipantData } from '@/domain/validators/participant';
import { createParticipation } from '../services/participation-factory';

export interface SubmitRaffleInput {
  raffle: Raffle;
  numbers: number[];
  participant: ParticipantData;
}

export class SubmitRaffleParticipationUseCase {
  constructor(private readonly writer: ParticipationWriter) {}

  execute({ raffle, numbers, participant }: SubmitRaffleInput): Participation {
    if (isClosed(raffle.closesAt)) throw new ValidationError('Esta rifa já foi encerrada.');
    if (numbers.length === 0) throw new ValidationError('Selecione ao menos um número.');
    if (numbers.some((n) => !isNumberAvailable(raffle, n))) {
      throw new ValidationError('Há números indisponíveis na seleção.');
    }
    if (!isValidParticipant(participant)) throw new ValidationError('Informe nome e e-mail válidos.');

    const participation = createParticipation({
      type: 'raffle',
      campaignId: raffle.id,
      campaignName: raffle.name,
      participantName: participant.name.trim(),
      email: participant.email.trim(),
      total: raffleTotalPrice(raffle, numbers.length),
      numbers,
    });
    this.writer.save(participation);
    return participation;
  }
}
