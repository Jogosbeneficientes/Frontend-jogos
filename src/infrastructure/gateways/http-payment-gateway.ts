import { PaymentNotConfiguredError } from '@/domain/errors';
import type { PaymentCharge, PaymentGateway, PaymentRequest, PaymentStatus } from '@/domain/repositories/payment-gateway';
import { BackendApiError, parseCampaignId, requestBackend } from './backend-api';

interface BackendOrderResponse {
  pedidoId: number;
  tokenPedido?: string;
  status: PaymentCharge['status'];
  pix?: {
    qrCodeBase64: string;
    copiaECola: string;
    expiraEm: string;
  };
}

interface BackendOrderStatusResponse {
  pedidoId: number;
  status: PaymentStatus['status'];
}

function isPaymentStatus(status: unknown): status is PaymentStatus['status'] {
  return typeof status === 'string'
    && ['pendente', 'pago', 'expirado', 'cancelado', 'pago_apos_expiracao'].includes(status);
}

function toBackendRequest(request: PaymentRequest) {
  const campanhaId = parseCampaignId(request.campaignId);
  const participante = {
    nome: request.payer.name,
    contato: request.payer.email,
    cpf: request.payer.cpf.replace(/\D/g, ''),
  };

  if (request.type === 'raffle') {
    if (!request.numbers?.length) throw new Error('Selecione ao menos um número da rifa.');
    return { tipo: 'rifa', campanhaId, participante, numeros: request.numbers };
  }
  if (request.type === 'bingo') {
    if (!request.cartelaIds?.length) throw new Error('Selecione ao menos uma cartela do bingo.');
    return { tipo: 'bingo', campanhaId, participante, cartelaIds: request.cartelaIds };
  }
  if (!Number.isSafeInteger(request.amount) || (request.amount ?? 0) <= 0) {
    throw new Error('Informe um valor válido para a contribuição.');
  }
  return { tipo: 'vaquinha', campanhaId, participante, valor: request.amount };
}

function mapCharge(order: BackendOrderResponse): PaymentCharge {
  if (!Number.isSafeInteger(order.pedidoId) || !order.tokenPedido || !order.pix || !isPaymentStatus(order.status)) {
    throw new Error('O backend não retornou os dados necessários da cobrança Pix.');
  }
  if (!order.pix.copiaECola || !order.pix.qrCodeBase64 || !order.pix.expiraEm) {
    throw new Error('O backend retornou dados Pix incompletos.');
  }

  return {
    id: String(order.pedidoId),
    orderToken: order.tokenPedido,
    status: order.status,
    pixCode: order.pix.copiaECola,
    qrCodeUrl: `data:image/png;base64,${order.pix.qrCodeBase64}`,
    expiresAt: order.pix.expiraEm,
  };
}

export class HttpPaymentGateway implements PaymentGateway {
  async createCharge(request: PaymentRequest): Promise<PaymentCharge> {
    try {
      const { provedor } = await requestBackend<{ provedor: 'asaas' | 'mock'; estadoDaConta: string }>(
        '/pagamentos/configuracao',
      );
      if (provedor === 'mock') {
        throw new PaymentNotConfiguredError(
          'O backend está em modo de simulação. Configure PIX_PROVIDER=asaas e as credenciais no backend para aceitar pagamentos reais.',
        );
      }
      if (provedor !== 'asaas') {
        throw new Error('O backend retornou um provedor Pix inválido.');
      }

      const order = await requestBackend<BackendOrderResponse>('/pedidos', {
        method: 'POST',
        body: JSON.stringify(toBackendRequest(request)),
      });
      return mapCharge(order);
    } catch (error) {
      if (error instanceof BackendApiError && error.status === 501) {
        throw new PaymentNotConfiguredError(error.message);
      }
      throw error;
    }
  }

  async getStatus(id: string, orderToken: string): Promise<PaymentStatus> {
    const pedidoId = Number(id);
    if (!Number.isSafeInteger(pedidoId) || pedidoId < 1) {
      throw new Error('O identificador do pedido é inválido.');
    }
    const order = await requestBackend<BackendOrderStatusResponse>(`/pedidos/${pedidoId}`, {
      headers: { 'X-Pedido-Token': orderToken },
    });
    if (order.pedidoId !== pedidoId) {
      throw new Error('O backend retornou um pedido diferente do solicitado.');
    }
    if (!isPaymentStatus(order.status)) throw new Error('O backend retornou um status de pedido inválido.');
    return { status: order.status };
  }
}
