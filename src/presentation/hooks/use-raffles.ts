'use client';

import { container } from '@/infrastructure/container';
import { useQuery } from './use-query';

export const useRaffles = () => useQuery(() => container.listRaffles.execute(), []);
export const useRaffle = (id: string) => useQuery(() => container.getRaffleById.execute(id), [id]);
