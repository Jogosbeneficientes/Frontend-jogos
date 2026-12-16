import type { Raffle } from '@/domain/entities/raffle';

const CREATED_AT = '2026-12-01T00:00:00.000Z';

export const RAFFLE_SEEDS: readonly Raffle[] = [
  { id: 'arte-cultura', name: 'Rifa Arte e Cultura', prize: 'Violão', prizeDetails: 'Detalhes do prêmio a confirmar pela instituição.', description: 'Participe desta ação e concorra a um prêmio especial. Sua colaboração fortalece os projetos da instituição.', price: 10, image: '/images/rifas/premio-arte-cultura.png', sold: 38, total: 100, closesAt: '2027-03-31', createdAt: CREATED_AT },
  { id: 'cesta-especial', name: 'Rifa Cesta Especial', prize: 'Cesta de flores e chocolates', prizeDetails: 'Detalhes do prêmio a confirmar pela instituição.', description: 'Uma cesta preparada com carinho para tornar a campanha ainda mais especial.', price: 5, image: '/images/rifas/premio-cesta-especial.png', sold: 52, total: 100, closesAt: '2027-03-31', createdAt: CREATED_AT },
  { id: 'experiencia-especial', name: 'Rifa Experiência Especial', prize: 'Automóvel', prizeDetails: 'Detalhes do prêmio a confirmar pela instituição.', description: 'Apoie a Casa São Domingos Sávio e participe desta oportunidade especial.', price: 20, image: '/images/rifas/premio-experiencia-especial.png', sold: 24, total: 200, closesAt: '2027-03-31', createdAt: CREATED_AT },
];
