import type { PlatformSummary } from '@/domain/entities/platform-summary';
import type { PlatformSummaryRepository } from '@/domain/repositories/platform-summary-repository';

export class GetPlatformSummaryUseCase {
  constructor(private readonly summaries: PlatformSummaryRepository) {}

  execute(): Promise<PlatformSummary> {
    return this.summaries.get();
  }
}
