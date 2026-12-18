export interface PlatformSummary {
  totalArrecadado: number;
  rifasAtivas: number;
  bingosAtivos: number;
  vaquinhasAtivas: number;
  destaque: {
    id: number;
    titulo: string;
    percentual: number;
  } | null;
}
