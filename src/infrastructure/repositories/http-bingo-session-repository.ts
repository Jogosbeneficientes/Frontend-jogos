import type { BingoCard, BingoSession } from '@/domain/entities/bingo-session';
import type { BingoSessionRepository } from '@/domain/repositories/bingo-session-repository';
import { BackendApiError, listAllPages, parseCampaignId, requestBackend } from '../gateways/backend-api';

interface BingoSummary {
  id: number;
  titulo: string;
  dataHora: string;
  status: string;
  precoCartela: number;
  cartelasDisponiveis: number;
}

interface BingoDetail extends BingoSummary {
  descricao?: string;
  premio: string;
  transmissao: { aoVivo: boolean; youtubeUrl?: string; inicio: string };
}

interface BingoCardsResponse {
  dados: BingoCard[];
}

function mapSession(detail: BingoDetail, cards?: BingoCard[]): BingoSession {
  const date = new Date(detail.dataHora);
  if (Number.isNaN(date.getTime())) throw new Error('A API retornou uma data de bingo inválida.');
  const availableCount = cards
    ? cards.filter((card) => card.status === 'disponivel').length
    : detail.cartelasDisponiveis;
  const reservedCount = cards ? cards.filter((card) => card.status === 'reservada').length : 0;
  const statusLabel =
    detail.status === 'vendas_abertas'
      ? 'Aberto'
      : detail.status === 'em_andamento'
        ? 'Em andamento'
        : 'Encerrado';

  return {
    id: String(detail.id),
    name: detail.titulo,
    shortName: detail.titulo.slice(0, 24),
    description: detail.descricao ?? '',
    cardPrice: detail.precoCartela / 100,
    boardSize: cards?.length ?? detail.cartelasDisponiveis,
    dateLabel: date.toLocaleDateString('pt-BR'),
    capacityLabel: `${cards?.length ?? detail.cartelasDisponiveis} cartelas`,
    image: '/images/casa-sao-domingos-savio.png',
    drawDate: date.toLocaleDateString('pt-BR'),
    drawTime: date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    prizes: detail.premio,
    rules: '',
    status: statusLabel,
    availableCount,
    reservedCount,
    purchasable: detail.status === 'vendas_abertas',
    streamUrl: detail.transmissao.youtubeUrl,
    cartelas: cards,
  };
}

export class HttpBingoSessionRepository implements BingoSessionRepository {
  async findAll(): Promise<BingoSession[]> {
    const summaries = await listAllPages<BingoSummary>('/bingos?status=vendas_abertas');
    return Promise.all(
      summaries.map(async ({ id }) => {
        const detail = await requestBackend<BingoDetail>(`/bingos/${id}`);
        return mapSession(detail);
      }),
    );
  }

  async findById(id: string): Promise<BingoSession | null> {
    let campaignId: number;
    try {
      campaignId = parseCampaignId(id);
    } catch {
      return null;
    }

    try {
      return await this.loadSession(campaignId);
    } catch (error) {
      if (error instanceof BackendApiError && error.status === 404) return null;
      throw error;
    }
  }

  private async loadSession(id: number): Promise<BingoSession> {
    const [detail, cards] = await Promise.all([
      requestBackend<BingoDetail>(`/bingos/${id}`),
      requestBackend<BingoCardsResponse>(`/bingos/${id}/cartelas`),
    ]);
    if (!Array.isArray(cards.dados)) throw new Error('A API retornou cartelas inválidas.');
    return mapSession(detail, cards.dados);
  }
}
