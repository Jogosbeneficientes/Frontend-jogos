import { isValidParticipation, type Participation } from '@/domain/entities/participation';
import type { ParticipationReader, ParticipationWriter } from '@/domain/repositories/participation-store';

const STORAGE_KEY = 'participacao';

/** Só deve ser chamado no navegador (dentro de handlers/effects). */
export class SessionStorageParticipationStore implements ParticipationWriter, ParticipationReader {
  save(participation: Participation): void {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(participation));
  }

  get(): Participation | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      return isValidParticipation(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
}
