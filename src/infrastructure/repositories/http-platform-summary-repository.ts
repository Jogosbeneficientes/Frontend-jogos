import type { PlatformSummary } from '@/domain/entities/platform-summary';
import type { PlatformSummaryRepository } from '@/domain/repositories/platform-summary-repository';
import { requestBackend } from '../gateways/backend-api';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function isFeaturedCampaign(value: unknown): value is NonNullable<PlatformSummary['destaque']> {
  return (
    isRecord(value) &&
    isNonNegativeInteger(value.id) &&
    value.id > 0 &&
    typeof value.titulo === 'string' &&
    value.titulo.trim().length > 0 &&
    typeof value.percentual === 'number' &&
    Number.isFinite(value.percentual) &&
    value.percentual >= 0
  );
}

function parsePlatformSummary(value: unknown): PlatformSummary {
  if (
    !isRecord(value) ||
    !isNonNegativeInteger(value.totalArrecadado) ||
    !isNonNegativeInteger(value.rifasAtivas) ||
    !isNonNegativeInteger(value.bingosAtivos) ||
    !isNonNegativeInteger(value.vaquinhasAtivas) ||
    (value.destaque !== null && !isFeaturedCampaign(value.destaque))
  ) {
    throw new Error('A API retornou indicadores da plataforma inválidos.');
  }

  return {
    totalArrecadado: value.totalArrecadado,
    rifasAtivas: value.rifasAtivas,
    bingosAtivos: value.bingosAtivos,
    vaquinhasAtivas: value.vaquinhasAtivas,
    destaque: value.destaque,
  };
}

export class HttpPlatformSummaryRepository implements PlatformSummaryRepository {
  async get(): Promise<PlatformSummary> {
    return parsePlatformSummary(await requestBackend<unknown>('/resumo'));
  }
}
