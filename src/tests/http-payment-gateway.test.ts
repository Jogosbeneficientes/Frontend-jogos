import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PaymentRequest } from '@/domain/repositories/payment-gateway';
import { HttpPaymentGateway } from '@/infrastructure/gateways/http-payment-gateway';

test('payment gateway sends participant email using the backend contato field', async () => {
  const originalFetch = globalThis.fetch;
  const requests: Array<{ url: string; body?: Record<string, unknown> }> = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    const body = typeof init?.body === 'string'
      ? JSON.parse(init.body) as Record<string, unknown>
      : undefined;
    requests.push({ url, body });

    if (url.endsWith('/pagamentos/configuracao')) {
      return new Response(JSON.stringify({ provedor: 'asaas', estadoDaConta: 'nao_verificada' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        erro: { codigo: 'VALIDACAO', mensagem: 'Dados inválidos.' },
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  };

  const request: PaymentRequest = {
    type: 'raffle',
    campaignId: '6',
    payer: { name: 'João Teste', email: 'joao@example.com', cpf: '529.982.247-25' },
    numbers: [1, 100],
  };

  try {
    await assert.rejects(
      new HttpPaymentGateway().createCharge(request),
      /Dados inválidos/,
    );

    assert.equal(requests.length, 2);
    assert.deepEqual(requests[1].body, {
      tipo: 'rifa',
      campanhaId: 6,
      participante: { nome: 'João Teste', contato: 'joao@example.com', cpf: '52998224725' },
      numeros: [1, 100],
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
