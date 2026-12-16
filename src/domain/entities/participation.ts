export type ParticipationType = 'raffle' | 'donation' | 'bingo';

/** Para suportar um novo tipo de participação, basta acrescentar uma entrada aqui. */
export const participationTypeLabel: Record<ParticipationType, string> = {
  raffle: 'Rifa',
  donation: 'Contribuição',
  bingo: 'Bingo',
};

export interface Participation {
  type: ParticipationType;
  /** Id da rifa, vaquinha ou sessão de bingo escolhida. */
  campaignId: string;
  campaignName: string;
  participantName: string;
  email: string;
  total: number;
  numbers?: number[];
  createdAt: string;
}

export function isValidParticipation(value: unknown): value is Participation {
  if (!value || typeof value !== 'object') return false;
  const total = Number((value as { total?: unknown }).total);
  return Number.isFinite(total) && total > 0;
}
