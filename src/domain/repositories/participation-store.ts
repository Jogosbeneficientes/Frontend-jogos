import type { Participation } from '../entities/participation';

/** Quem só grava (casos de uso de envio) não precisa conhecer a leitura, e vice-versa. */
export interface ParticipationWriter {
  save(participation: Participation): void;
}

export interface ParticipationReader {
  get(): Participation | null;
}
