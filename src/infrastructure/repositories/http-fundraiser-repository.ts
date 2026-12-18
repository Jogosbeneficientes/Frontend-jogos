import { DEFAULT_FUNDRAISER_IMAGE, type Fundraiser } from '@/domain/entities/fundraiser';
import type { FundraiserRepository } from '@/domain/repositories/fundraiser-repository';
import { BackendApiError, listAllPages, parseCampaignId, requestBackend } from '../gateways/backend-api';

interface FundraiserSummary {
  id: number;
  titulo: string;
  meta: number;
  arrecadado: number;
  status: string;
}

interface FundraiserDetail extends FundraiserSummary {
  descricao?: string;
  dataEncerramento?: string;
}

function toFundraiser(campaign: FundraiserDetail): Fundraiser {
  const description = campaign.descricao ?? '';
  return {
    id: String(campaign.id),
    title: campaign.titulo,
    image: DEFAULT_FUNDRAISER_IMAGE,
    description,
    purpose: description,
    goal: campaign.meta / 100,
    raised: campaign.arrecadado / 100,
    closesAt: campaign.dataEncerramento
      ? new Date(campaign.dataEncerramento).toISOString().slice(0, 10)
      : '9999-12-31',
    createdAt: '',
    purchasable: campaign.status === 'ativa',
  };
}

export class HttpFundraiserRepository implements FundraiserRepository {
  async findAll(): Promise<Fundraiser[]> {
    const summaries = await listAllPages<FundraiserSummary>('/vaquinhas?status=ativa');
    return Promise.all(
      summaries.map(async ({ id }) =>
        toFundraiser(await requestBackend<FundraiserDetail>(`/vaquinhas/${id}`)),
      ),
    );
  }

  async findById(id: string): Promise<Fundraiser | null> {
    let campaignId: number;
    try {
      campaignId = parseCampaignId(id);
    } catch {
      return null;
    }

    try {
      return toFundraiser(await requestBackend<FundraiserDetail>(`/vaquinhas/${campaignId}`));
    } catch (error) {
      if (error instanceof BackendApiError && error.status === 404) return null;
      throw error;
    }
  }
}
