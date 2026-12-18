export const DEFAULT_FUNDRAISER_IMAGE = '/images/casa-sao-domingos-fachada.png';

export interface Fundraiser {
  id: string;
  title: string;
  image: string;
  description: string;
  /** Finalidade da arrecadação. */
  purpose: string;
  goal: number;
  raised: number;
  /** Data de encerramento (AAAA-MM-DD). */
  closesAt: string;
  createdAt: string;
  purchasable?: boolean;
}

export const fundraiserProgress = (f: Fundraiser): number =>
  f.goal > 0 ? Math.min(100, Math.round((f.raised / f.goal) * 100)) : 0;
