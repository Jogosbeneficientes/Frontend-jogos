import type { BingoSession } from '@/domain/entities/bingo-session';
import type { BingoSessionRepository } from '@/domain/repositories/bingo-session-repository';

export class GetBingoSessionByIdUseCase {
  constructor(private readonly sessions: BingoSessionRepository) {}

  execute(id: string): Promise<BingoSession | null> {
    return this.sessions.findById(id);
  }
}
