import { NextResponse } from 'next/server';

/**
 * PONTO DE INTEGRAÇÃO DO PAGAMENTO (Pix).
 *
 * Esta rota roda no servidor, então é aqui — e somente aqui — que ficam as credenciais.
 * Enquanto PAYMENT_PROVIDER e PAYMENT_API_KEY não estiverem definidos, responde 501
 * e a interface mostra "pagamento ainda não configurado".
 *
 * Para integrar de verdade:
 *  1. Escolha o provedor (Mercado Pago, Asaas, Pagar.me, EFI, etc.) e obtenha as credenciais.
 *  2. Defina as variáveis no .env.local (ver .env.example).
 *  3. Chame a API do provedor abaixo e devolva { id, pixCode, qrCodeUrl, expiresAt }.
 *  4. Crie também um webhook (ex.: /api/payments/webhook) para confirmar o pagamento e
 *     só então atualizar o "arrecadado"/números vendidos — isso exige backend e banco de dados.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { amount?: unknown; payer?: { name?: unknown; email?: unknown } } | null;

  if (!body || typeof body.amount !== 'number' || !(body.amount > 0) || !body.payer?.name || !body.payer?.email) {
    return NextResponse.json({ message: 'Dados de pagamento inválidos.' }, { status: 400 });
  }

  const provider = process.env.PAYMENT_PROVIDER;
  const apiKey = process.env.PAYMENT_API_KEY;

  if (!provider || !apiKey) {
    return NextResponse.json(
      { code: 'PAYMENT_NOT_CONFIGURED', message: 'Defina PAYMENT_PROVIDER e PAYMENT_API_KEY para habilitar o Pix.' },
      { status: 501 },
    );
  }

  return NextResponse.json(
    { code: 'PAYMENT_PROVIDER_NOT_IMPLEMENTED', message: `O provedor "${provider}" está configurado, mas o adaptador ainda não foi implementado nesta rota.` },
    { status: 501 },
  );
}
