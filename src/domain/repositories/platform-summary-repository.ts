import type { PlatformSummary } from '../entities/platform-summary';

export interface PlatformSummaryRepository {
  get(): Promise<PlatformSummary>;
}
