export const DONATION_PRESETS = [10, 20, 30, 50, 100] as const;
export const DEFAULT_DONATION = 30;

/** O valor digitado (se houver) tem prioridade sobre o valor predefinido. */
export const resolveDonationAmount = (preset: number, custom: string): number =>
  custom.trim() ? Number(custom.replace(',', '.')) : preset;

export const isValidDonationAmount = (amount: number): boolean =>
  Number.isFinite(amount) && amount > 0;
