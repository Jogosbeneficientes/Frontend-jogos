import type { Participation } from '@/domain/entities/participation';

export function createParticipation(data: Omit<Participation, 'createdAt'>): Participation {
  return { ...data, createdAt: new Date().toISOString() };
}
