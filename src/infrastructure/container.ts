import { GetBingoSessionByIdUseCase } from '@/application/use-cases/get-bingo-session-by-id';
import { GetCampaignSummaryUseCase } from '@/application/use-cases/get-campaign-summary';
import { GetCurrentParticipationUseCase } from '@/application/use-cases/get-current-participation';
import { GetFundraiserByIdUseCase } from '@/application/use-cases/get-fundraiser-by-id';
import { GetPlatformSummaryUseCase } from '@/application/use-cases/get-platform-summary';
import { GetPaymentStatusUseCase } from '@/application/use-cases/get-payment-status';
import { GetRaffleByIdUseCase } from '@/application/use-cases/get-raffle-by-id';
import { ListBingoSessionsUseCase } from '@/application/use-cases/list-bingo-sessions';
import { ListFundraisersUseCase } from '@/application/use-cases/list-fundraisers';
import { ListRafflesUseCase } from '@/application/use-cases/list-raffles';
import { StartPaymentUseCase } from '@/application/use-cases/start-payment';
import { SubmitBingoParticipationUseCase } from '@/application/use-cases/submit-bingo-participation';
import { SubmitDonationUseCase } from '@/application/use-cases/submit-donation';
import { SubmitRaffleParticipationUseCase } from '@/application/use-cases/submit-raffle-participation';
import { HttpPaymentGateway } from './gateways/http-payment-gateway';
import { HttpBingoSessionRepository } from './repositories/http-bingo-session-repository';
import { HttpFundraiserRepository } from './repositories/http-fundraiser-repository';
import { HttpPlatformSummaryRepository } from './repositories/http-platform-summary-repository';
import { HttpRaffleRepository } from './repositories/http-raffle-repository';
import { SessionStoragePaymentSessionStore } from './repositories/session-storage-payment-session-store';
import { SessionStorageParticipationStore } from './repositories/session-storage-participation-store';

const raffleRepository = new HttpRaffleRepository();
const fundraiserRepository = new HttpFundraiserRepository();
const bingoSessionRepository = new HttpBingoSessionRepository();
const platformSummaryRepository = new HttpPlatformSummaryRepository();
const participationStore = new SessionStorageParticipationStore();
const paymentSessionStore = new SessionStoragePaymentSessionStore();
const paymentGateway = new HttpPaymentGateway();

export const container = {
  listRaffles: new ListRafflesUseCase(raffleRepository),
  getRaffleById: new GetRaffleByIdUseCase(raffleRepository),
  listFundraisers: new ListFundraisersUseCase(fundraiserRepository),
  getFundraiserById: new GetFundraiserByIdUseCase(fundraiserRepository),
  listBingoSessions: new ListBingoSessionsUseCase(bingoSessionRepository),
  getBingoSessionById: new GetBingoSessionByIdUseCase(bingoSessionRepository),
  getPlatformSummary: new GetPlatformSummaryUseCase(platformSummaryRepository),
  submitRaffleParticipation: new SubmitRaffleParticipationUseCase(participationStore),
  submitDonation: new SubmitDonationUseCase(participationStore),
  submitBingoParticipation: new SubmitBingoParticipationUseCase(participationStore),
  getCurrentParticipation: new GetCurrentParticipationUseCase(participationStore),
  paymentSessionStore,
  getCampaignSummary: new GetCampaignSummaryUseCase(raffleRepository, fundraiserRepository, bingoSessionRepository),
  startPayment: new StartPaymentUseCase(paymentGateway),
  getPaymentStatus: new GetPaymentStatusUseCase(paymentGateway),
} as const;
