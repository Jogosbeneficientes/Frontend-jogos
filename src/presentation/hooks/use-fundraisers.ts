'use client';

import { container } from '@/infrastructure/container';
import { useQuery } from './use-query';

export const useFundraisers = () => useQuery(() => container.listFundraisers.execute(), []);
export const useFundraiser = (id: string) => useQuery(() => container.getFundraiserById.execute(id), [id]);
