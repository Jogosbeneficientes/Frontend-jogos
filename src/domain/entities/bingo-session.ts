export interface BingoSession {
  id: string;
  name: string;
  shortName: string;
  description: string;
  cardPrice: number;
  boardSize: number;
  dateLabel: string;
  capacityLabel: string;
  image: string;
  drawDate: string;
  drawTime: string;
  prizes: string;
  rules: string;
  status: 'Aberto' | 'Em andamento' | 'Encerrado';
  availableCount?: number;
  reservedCount?: number;
  purchasable?: boolean;
  streamUrl?: string;
  cartelas?: BingoCard[];
}

export interface BingoCard {
  id: number;
  numeros: number[];
  status: 'disponivel' | 'reservada' | 'vendida';
}
export const listBoardNumbers = (session: BingoSession): number[] =>
  Array.from({ length: session.boardSize }, (_, i) => i + 1);
