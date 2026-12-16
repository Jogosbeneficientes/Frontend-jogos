import type { Fundraiser } from '@/domain/entities/fundraiser';

// Valores de meta e arrecadado são demonstrativos (não vêm de pagamentos reais).
export const FUNDRAISER_SEEDS: readonly Fundraiser[] = [
  {
    id: 'vaquinha-solidaria',
    title: 'Vaquinha solidária',
    image: '/images/casa-sao-domingos-fachada.png',
    description: 'Toda contribuição é bem-vinda. Escolha um valor e apoie o trabalho de cuidado, acolhimento e transformação da Casa São Domingos Sávio.',
    purpose: 'Apoiar a continuidade das ações da Casa São Domingos Sávio.',
    goal: 10000,
    raised: 3200,
    closesAt: '2027-06-30',
    createdAt: '2026-12-01T00:00:00.000Z',
  },
];
