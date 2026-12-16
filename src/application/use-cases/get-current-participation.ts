import type { Participation } from '@/domain/entities/participation';
import type { ParticipationReader } from '@/domain/repositories/participation-store';

export class GetCurrentParticipationUseCase {
  constructor(private readonly reader: ParticipationReader) {}

  execute(): Participation | null {
    return this.reader.get();
  }
}
