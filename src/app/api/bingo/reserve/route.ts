import { DEMO_BINGO_ID, getDemoCards } from '@/shared/lib/bingo-demo-store';
import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export async function POST(req: NextRequest) {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if ((!base || !key)) {
    try {
      const { bingoId, numbers, participantName, email, participantToken } = await req.json();
      if (bingoId !== DEMO_BINGO_ID) return NextResponse.json({ error: 'Banco de dados do bingo não configurado.' }, { status: 503 });
      if (!Array.isArray(numbers) || !numbers.length || !participantName?.trim() || !email?.trim() || !participantToken) return NextResponse.json({ error: 'Informe participante e pelo menos um cartão.' }, { status: 400 });
      const unique = [...new Set(numbers.map(Number))];
      if (unique.length !== numbers.length || unique.some(n => !Number.isInteger(n) || n < 1 || n > 50)) return NextResponse.json({ error: 'Seleção de cartões inválida.' }, { status: 400 });
      const cards = getDemoCards();
      if (unique.some(n => cards.some(c => c.card_number === n && c.status !== 'expired'))) return NextResponse.json({ error: 'Um ou mais cartões já estão ocupados. Atualize a página.' }, { status: 409 });
      unique.forEach(n => cards.push({ card_number: n, status: 'reserved', participant_token: participantToken, participant_name: participantName.trim(), email: email.trim() }));
      return NextResponse.json({ success: true, reserved: unique });
    } catch { return NextResponse.json({ error: 'Falha ao processar a reserva de demonstração.' }, { status: 500 }); }
  }
  try {
    const { bingoId, numbers, participantName, email, participantToken } = await req.json();
    if (!bingoId || !Array.isArray(numbers) || !numbers.length || !participantName?.trim() || !email?.trim() || !participantToken) {
      return NextResponse.json({ error: 'Informe participante e pelo menos um cartão.' }, { status: 400 });
    }
    const unique = [...new Set(numbers.map(Number))];
    if (unique.length !== numbers.length || unique.some(n => !Number.isInteger(n) || n < 1)) return NextResponse.json({ error: 'Seleção de cartões inválida.' }, { status: 400 });
    const response = await fetch(`${base}/rest/v1/rpc/reserve_bingo_cards`, {
      method: 'POST', cache: 'no-store',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_bingo_id: bingoId, p_numbers: unique, p_participant_name: participantName.trim(), p_email: email.trim(), p_participant_token: participantToken }),
    });
    const result = await response.json();
    if (!response.ok) return NextResponse.json({ error: result.message || 'Não foi possível reservar os cartões.' }, { status: 409 });
    return NextResponse.json(result);
  } catch { return NextResponse.json({ error: 'Falha ao processar a reserva.' }, { status: 500 }); }
}
