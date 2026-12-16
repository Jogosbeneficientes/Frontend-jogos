import { todayISO } from '@/shared/lib/date';

/** Uma campanha encerra ao fim do dia indicado em `closesAt`. */
export const isClosed = (closesAt: string, today: string = todayISO()): boolean => closesAt < today;
