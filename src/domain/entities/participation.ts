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
  cartelaIds?: number[];
  createdAt: string;
}

export function isValidParticipation(value: unknown): value is Participation {
  if (!value || typeof value !== 'object') return false;
  const participation = value as Partial<Participation>;
  const validNumbers = (items: unknown): boolean =>
    Array.isArray(items) && items.every((item) => Number.isSafeInteger(item) && item > 0);

  return (participation.type === 'raffle' || participation.type === 'donation' || participation.type === 'bingo')
    && typeof participation.campaignId === 'string'
    && participation.campaignId.length > 0
    && typeof participation.campaignName === 'string'
    && typeof participation.participantName === 'string'
    && typeof participation.email === 'string'
    && Number.isFinite(participation.total)
    && (participation.total ?? 0) > 0
    && typeof participation.createdAt === 'string'
    && !Number.isNaN(Date.parse(participation.createdAt))
    && (participation.numbers === undefined || validNumbers(participation.numbers))
    && (participation.cartelaIds === undefined || validNumbers(participation.cartelaIds));
}
