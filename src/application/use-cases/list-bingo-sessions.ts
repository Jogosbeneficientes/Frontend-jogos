import type { BingoSession } from '@/domain/entities/bingo-session';
import type { BingoSessionRepository } from '@/domain/repositories/bingo-session-repository';

export class ListBingoSessionsUseCase {
  constructor(private readonly sessions: BingoSessionRepository) {}

  execute(): Promise<BingoSession[]> {
    return this.sessions.findAll();
  }
}
