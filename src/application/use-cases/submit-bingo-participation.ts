import { ValidationError } from '@/domain/errors';
import type { BingoSession } from '@/domain/entities/bingo-session';
import type { Participation } from '@/domain/entities/participation';
import type { ParticipationWriter } from '@/domain/repositories/participation-store';
import { isValidParticipant, type ParticipantData } from '@/domain/validators/participant';
import { createParticipation } from '../services/participation-factory';

export interface SubmitBingoInput {
  session: BingoSession;
  numbers: number[];
  participant: ParticipantData;
}

export class SubmitBingoParticipationUseCase {
  constructor(private readonly writer: ParticipationWriter) {}

  execute({ session, numbers, participant }: SubmitBingoInput): Participation {
    if (!isValidParticipant(participant)) throw new ValidationError('Informe nome e e-mail válidos.');

    const participation = createParticipation({
      type: 'bingo',
      campaignId: session.id,
      campaignName: session.name,
      participantName: participant.name.trim(),
      email: participant.email.trim(),
      total: session.cardPrice,
      numbers,
    });
    this.writer.save(participation);
    return participation;
  }
}
