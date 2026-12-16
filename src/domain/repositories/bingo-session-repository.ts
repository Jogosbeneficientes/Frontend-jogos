import type { BingoSession } from '../entities/bingo-session';

export interface BingoSessionRepository {
  findAll(): Promise<BingoSession[]>;
  findById(id: string): Promise<BingoSession | null>;
}
