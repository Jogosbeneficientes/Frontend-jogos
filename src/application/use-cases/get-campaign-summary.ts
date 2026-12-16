import type { CampaignSummary } from '@/domain/entities/campaign-summary';
import type { Participation } from '@/domain/entities/participation';
import type { BingoSessionRepository } from '@/domain/repositories/bingo-session-repository';
import type { FundraiserRepository } from '@/domain/repositories/fundraiser-repository';
import type { RaffleRepository } from '@/domain/repositories/raffle-repository';

/** Descobre a campanha (rifa, vaquinha ou bingo) a que uma participação pertence. */
export class GetCampaignSummaryUseCase {
  constructor(
    private readonly raffles: RaffleRepository,
    private readonly fundraisers: FundraiserRepository,
    private readonly bingoSessions: BingoSessionRepository,
  ) {}

  async execute(participation: Participation): Promise<CampaignSummary | null> {
    const { type, campaignId } = participation;
    if (!campaignId) return null;

    if (type === 'raffle') {
      const raffle = await this.raffles.findById(campaignId);
      return raffle && { title: raffle.name, description: raffle.description, image: raffle.image, href: `/rifas/${raffle.id}` };
    }
    if (type === 'donation') {
      const f = await this.fundraisers.findById(campaignId);
      return f && { title: f.title, description: f.description, image: f.image, href: `/vaquinha/${f.id}`, goal: f.goal, raised: f.raised };
    }
    const session = await this.bingoSessions.findById(campaignId);
    return session && { title: session.name, description: session.description, href: `/bingo/${session.id}` };
  }
}
