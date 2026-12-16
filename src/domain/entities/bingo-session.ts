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
  status: 'Aberto' | 'Encerrado' | 'Finalizado';
  availableCount?: number;
  reservedCount?: number;
}
export const listBoardNumbers = (session: BingoSession): number[] =>
  Array.from({ length: session.boardSize }, (_, i) => i + 1);
