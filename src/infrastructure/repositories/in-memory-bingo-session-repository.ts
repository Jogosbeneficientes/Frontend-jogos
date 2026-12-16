import type { BingoSession } from '@/domain/entities/bingo-session';
import type { BingoSessionRepository } from '@/domain/repositories/bingo-session-repository';

const SESSIONS: readonly BingoSession[] = [
  {
    id: 'sessao-solidaria',
    name: 'Bingo Solidário',
    shortName: 'Solidária',
    description: 'Uma sessão especial para reunir pessoas em apoio à instituição.',
    cardPrice: 30,
    boardSize: 25,
    dateLabel: 'Data a confirmar',
    capacityLabel: 'Vagas conforme disponibilidade',
  },
];

export class InMemoryBingoSessionRepository implements BingoSessionRepository {
  async findAll(): Promise<BingoSession[]> {
    return [...SESSIONS];
  }

  async findById(id: string): Promise<BingoSession | null> {
    return SESSIONS.find((session) => session.id === id) ?? null;
  }
}
