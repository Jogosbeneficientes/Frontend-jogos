export const DEFAULT_RAFFLE_IMAGE = '/images/rifas/rifa-facil.png';
export const RAFFLE_MIN_NUMBERS = 2;
export const RAFFLE_MAX_NUMBERS = 1000;

export interface Raffle {
  id: string;
  /** Título da rifa. */
  name: string;
  prize: string;
  /** Informações detalhadas sobre o prêmio. */
  prizeDetails: string;
  description: string;
  /** Valor por número, em reais. */
  price: number;
  image: string;
  sold: number;
  total: number;
  /** Data de encerramento (AAAA-MM-DD). */
  closesAt: string;
  drawInfo?: string;
  organizerContact?: string;
  createdAt: string;
  purchasable?: boolean;
  unavailableNumbers?: number[];
}

export const soldPercentage = (raffle: Raffle): number =>
  Math.round((raffle.sold / raffle.total) * 100);

/** No modelo demonstrativo, os primeiros `sold` números já estão vendidos. */
export const isNumberAvailable = (raffle: Raffle, n: number): boolean => {
  if (raffle.purchasable === false) return false;
  if (raffle.unavailableNumbers) return !raffle.unavailableNumbers.includes(n);
  return n > raffle.sold;
};

export const listRaffleNumbers = (raffle: Raffle): number[] =>
  Array.from({ length: raffle.total }, (_, i) => i + 1);

export const raffleTotalPrice = (raffle: Raffle, quantity: number): number =>
  raffle.price * quantity;
