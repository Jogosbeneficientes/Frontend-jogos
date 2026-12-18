import { DEFAULT_RAFFLE_IMAGE, type Raffle } from '@/domain/entities/raffle';
import type { RaffleRepository } from '@/domain/repositories/raffle-repository';
import { BackendApiError, listAllPages, parseCampaignId, requestBackend } from '../gateways/backend-api';

interface RaffleSummary {
  id: number;
  titulo: string;
  descricao?: string;
  status: string;
  precoNumero: number;
  disponiveis: number;
  vendidos: number;
  dataSorteio: string;
}

interface RaffleDetail extends RaffleSummary {
  premio: string;
  totalNumeros: number;
}

interface RaffleNumbers {
  numeros: Array<{ numero: number; status: string }>;
}

function asDateOnly(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error('A API retornou uma data de rifa inválida.');
  return date.toISOString().slice(0, 10);
}

function toRaffle(summary: RaffleSummary, detail: RaffleDetail, unavailableNumbers?: number[]): Raffle {
  return {
    id: String(summary.id),
    name: summary.titulo,
    prize: detail.premio,
    prizeDetails: detail.premio,
    description: summary.descricao ?? '',
    price: summary.precoNumero / 100,
    image: DEFAULT_RAFFLE_IMAGE,
    sold: summary.vendidos,
    total: detail.totalNumeros,
    closesAt: asDateOnly(summary.dataSorteio),
    createdAt: summary.dataSorteio,
    purchasable: summary.status === 'ativa',
    unavailableNumbers,
  };
}

export class HttpRaffleRepository implements RaffleRepository {
  async findAll(): Promise<Raffle[]> {
    const summaries = await listAllPages<RaffleSummary>('/rifas?status=ativa');
    return Promise.all(
      summaries.map(async (summary) => {
        const detail = await requestBackend<RaffleDetail>(`/rifas/${summary.id}`);
        return toRaffle(summary, detail);
      }),
    );
  }

  async findById(id: string): Promise<Raffle | null> {
    let campaignId: number;
    try {
      campaignId = parseCampaignId(id);
    } catch {
      return null;
    }

    try {
      const [detail, numbers] = await Promise.all([
        requestBackend<RaffleDetail>(`/rifas/${campaignId}`),
        requestBackend<RaffleNumbers>(`/rifas/${campaignId}/numeros`),
      ]);
      const unavailable = numbers.numeros
        .filter((number) => number.status !== 'disponivel')
        .map((number) => number.numero);
      return toRaffle(detail, detail, unavailable);
    } catch (error) {
      if (error instanceof BackendApiError && error.status === 404) return null;
      throw error;
    }
  }
}
