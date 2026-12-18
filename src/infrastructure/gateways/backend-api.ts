export class BackendApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = 'BackendApiError';
  }
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'
).replace(/\/+$/, '');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function requestBackend<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  headers.set('ngrok-skip-browser-warning', '1');
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
  const text = await response.text();
  let payload: unknown;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error('A API retornou uma resposta inválida.');
    }
  }

  if (!response.ok) {
    const error = isRecord(payload) && isRecord(payload.erro) ? payload.erro : undefined;
    const message =
      (error && typeof error.mensagem === 'string' && error.mensagem) ||
      (isRecord(payload) && typeof payload.message === 'string' && payload.message) ||
      `A API respondeu com HTTP ${response.status}.`;
    const code = error && typeof error.codigo === 'string' ? error.codigo : undefined;
    throw new BackendApiError(message, response.status, code);
  }

  return payload as T;
}

export function parseCampaignId(id: string): number {
  const parsed = Number(id);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    throw new Error('Esta campanha não está vinculada ao cadastro do servidor.');
  }
  return parsed;
}

export async function listAllPages<T>(path: string): Promise<T[]> {
  const results: T[] = [];
  let page = 1;
  let total = Number.POSITIVE_INFINITY;

  while (results.length < total) {
    const separator = path.includes('?') ? '&' : '?';
    const response = await requestBackend<{ dados: T[]; total: number }>(
      `${path}${separator}pagina=${page}&limite=100`,
    );
    if (!Array.isArray(response.dados) || !Number.isSafeInteger(response.total) || response.total < 0) {
      throw new Error('A API retornou uma listagem de campanhas inválida.');
    }
    results.push(...response.dados);
    total = response.total;
    page += 1;
    if (response.dados.length === 0 && results.length < total) {
      throw new Error('A API retornou uma página vazia antes do fim da listagem.');
    }
  }

  return results;
}
