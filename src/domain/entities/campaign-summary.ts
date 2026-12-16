/** Visão resumida de uma campanha, usada na tela de pagamento. */
export interface CampaignSummary {
  title: string;
  description?: string;
  image?: string;
  /** Página da campanha. */
  href: string;
  goal?: number;
  raised?: number;
}
