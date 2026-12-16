import { DEMO_BINGO, DEMO_BINGO_ID, getDemoCards } from '@/shared/lib/bingo-demo-store';
import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const base = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if ((!base || !key) && id === DEMO_BINGO_ID) return NextResponse.json({ ...DEMO_BINGO, card_price: DEMO_BINGO.cardPrice, board_size: DEMO_BINGO.boardSize, draw_date: DEMO_BINGO.drawDate, draw_time: DEMO_BINGO.drawTime, cards: getDemoCards() });
  if (!base || !key) return NextResponse.json({ error: 'Banco de dados do bingo não configurado.' }, { status: 503 });
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  try {
    const [s, cards] = await Promise.all([
      fetch(`${base}/rest/v1/bingo_sessions?id=eq.${encodeURIComponent(id)}&select=*`, { headers, cache: 'no-store' }),
      fetch(`${base}/rest/v1/bingo_cards?bingo_id=eq.${encodeURIComponent(id)}&select=card_number,status,participant_token`, { headers, cache: 'no-store' }),
    ]);
    if (!s.ok || !cards.ok) throw new Error('Falha ao consultar bingo.');
    const sessions = await s.json(), occupied = await cards.json();
    return sessions[0] ? NextResponse.json({ ...sessions[0], cards: occupied }) : NextResponse.json({ error: 'Bingo não encontrado.' }, { status: 404 });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro interno' }, { status: 500 }); }
}
