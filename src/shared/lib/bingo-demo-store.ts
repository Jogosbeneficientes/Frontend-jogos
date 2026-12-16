/** Dados temporários para testar o bingo sem configurar o Supabase. */
export const DEMO_BINGO_ID = 'bingo-demo-casa-sao-domingos';
export const DEMO_BINGO = {
  id: DEMO_BINGO_ID,
  name: 'Bingo da Solidariedade – Casa São Domingos',
  shortName: 'Bingo da Solidariedade',
  description: 'Participe do nosso bingo de demonstração! Escolha seus cartões e teste a experiência de participação. Esta sessão é apenas para testes.',
  cardPrice: 5,
  boardSize: 50,
  drawDate: '2027-01-15',
  drawTime: '19:00',
  dateLabel: '2027-01-15',
  capacityLabel: '50 cartões',
  image: '/images/casa-sao-domingos-savio.png',
  prizes: '1º prêmio: cesta especial.\n2º prêmio: kit cultural.\n3º prêmio: surpresa especial.',
  rules: 'Bingo demonstrativo para testar a seleção e reserva de cartões. Os dados ficam apenas em memória e podem ser apagados ao reiniciar o servidor.',
  status: 'Aberto',
};

type DemoCard = { card_number: number; status: string; participant_token: string; participant_name?: string; email?: string };
type DemoStore = typeof globalThis & { __casaDomingosDemoBingoCards?: DemoCard[] };
const runtime = globalThis as DemoStore;
export function getDemoCards(): DemoCard[] {
  runtime.__casaDomingosDemoBingoCards ??= [
    { card_number: 3, status: 'reserved', participant_token: 'demo-visitor', participant_name: 'Participante de demonstração' },
    { card_number: 8, status: 'reserved', participant_token: 'demo-visitor' },
    { card_number: 17, status: 'reserved', participant_token: 'demo-visitor' },
  ];
  return runtime.__casaDomingosDemoBingoCards;
}
