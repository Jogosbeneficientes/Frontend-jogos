'use client';

import { useEffect, useState } from 'react';
import { todayISO } from '@/shared/lib/date';

/** Data de hoje calculada só no navegador (evita divergência com o HTML pré-renderizado). */
export function useToday(): string {
  const [today, setToday] = useState('');
  useEffect(() => setToday(todayISO()), []);
  return today;
}
