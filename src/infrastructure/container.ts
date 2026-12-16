import { CreateFundraiserUseCase } from '@/application/use-cases/create-fundraiser';
import { CreateRaffleUseCase } from '@/application/use-cases/create-raffle';
import { GetBingoSessionByIdUseCase } from '@/application/use-cases/get-bingo-session-by-id';
import { GetCampaignSummaryUseCase } from '@/application/use-cases/get-campaign-summary';
import { GetCurrentParticipationUseCase } from '@/application/use-cases/get-current-participation';
import { GetFundraiserByIdUseCase } from '@/application/use-cases/get-fundraiser-by-id';
import { GetRaffleByIdUseCase } from '@/application/use-cases/get-raffle-by-id';
import { ListBingoSessionsUseCase } from '@/application/use-cases/list-bingo-sessions';
import { ListFundraisersUseCase } from '@/application/use-cases/list-fundraisers';
import { ListRafflesUseCase } from '@/application/use-cases/list-raffles';
import { StartPaymentUseCase } from '@/application/use-cases/start-payment';
import { SubmitBingoParticipationUseCase } from '@/application/use-cases/submit-bingo-participation';
import { SubmitDonationUseCase } from '@/application/use-cases/submit-donation';
import { SubmitRaffleParticipationUseCase } from '@/application/use-cases/submit-raffle-participation';
import { HttpPaymentGateway } from './gateways/http-payment-gateway';
import { InMemoryBingoSessionRepository } from './repositories/in-memory-bingo-session-repository';
import { LocalStorageFundraiserRepository } from './repositories/local-storage-fundraiser-repository';
import { LocalStorageRaffleRepository } from './repositories/local-storage-raffle-repository';
import { SessionStorageParticipationStore } from './repositories/session-storage-participation-store';

// Para ligar a API real, troque as implementações aqui (ex.: HttpRaffleRepository).
// Rifas e vaquinhas ficam no localStorage do navegador enquanto não há backend.
const raffleRepository = new LocalStorageRaffleRepository();
const fundraiserRepository = new LocalStorageFundraiserRepository();
const bingoSessionRepository = new InMemoryBingoSessionRepository();
const participationStore = new SessionStorageParticipationStore();
const paymentGateway = new HttpPaymentGateway('/api/payments');

export const container = {
  listRaffles: new ListRafflesUseCase(raffleRepository),
  getRaffleById: new GetRaffleByIdUseCase(raffleRepository),
  createRaffle: new CreateRaffleUseCase(raffleRepository),
  listFundraisers: new ListFundraisersUseCase(fundraiserRepository),
  getFundraiserById: new GetFundraiserByIdUseCase(fundraiserRepository),
  createFundraiser: new CreateFundraiserUseCase(fundraiserRepository),
  listBingoSessions: new ListBingoSessionsUseCase(bingoSessionRepository),
  getBingoSessionById: new GetBingoSessionByIdUseCase(bingoSessionRepository),
  submitRaffleParticipation: new SubmitRaffleParticipationUseCase(participationStore),
  submitDonation: new SubmitDonationUseCase(participationStore),
  submitBingoParticipation: new SubmitBingoParticipationUseCase(participationStore),
  getCurrentParticipation: new GetCurrentParticipationUseCase(participationStore),
  getCampaignSummary: new GetCampaignSummaryUseCase(raffleRepository, fundraiserRepository, bingoSessionRepository),
  startPayment: new StartPaymentUseCase(paymentGateway),
} as const;
