import { ValidationError } from '@/domain/errors';
import { isClosed } from '@/domain/entities/campaign-dates';
import { isValidDonationAmount } from '@/domain/entities/donation';
import type { Fundraiser } from '@/domain/entities/fundraiser';
import type { Participation } from '@/domain/entities/participation';
import type { ParticipationWriter } from '@/domain/repositories/participation-store';
import { isValidParticipant, type ParticipantData } from '@/domain/validators/participant';
import { createParticipation } from '../services/participation-factory';

export interface SubmitDonationInput {
  fundraiser: Fundraiser;
  amount: number;
  participant: ParticipantData;
}

export class SubmitDonationUseCase {
  constructor(private readonly writer: ParticipationWriter) {}

  execute({ fundraiser, amount, participant }: SubmitDonationInput): Participation {
    if (isClosed(fundraiser.closesAt)) throw new ValidationError('Esta vaquinha já foi encerrada.');
    if (!isValidDonationAmount(amount)) throw new ValidationError('Informe um valor válido.');
    if (!isValidParticipant(participant)) throw new ValidationError('Informe nome e e-mail válidos.');

    const participation = createParticipation({
      type: 'donation',
      campaignId: fundraiser.id,
      campaignName: fundraiser.title,
      participantName: participant.name.trim(),
      email: participant.email.trim(),
      total: amount,
    });
    this.writer.save(participation);
    return participation;
  }
}
