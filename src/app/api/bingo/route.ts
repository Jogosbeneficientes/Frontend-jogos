import { DEMO_BINGO, getDemoCards } from '@/shared/lib/bingo-demo-store';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const base = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const configured = Boolean(base && key);
async function supabase(path: string, init?: RequestInit) {
  if (!configured) throw new Error('Bingo ainda não configurado. Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.');
  const response = await fetch(`${base}/rest/v1/${path}`, {
    ...init, cache: 'no-store',
    headers: { apikey: key!, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(init?.headers || {}) },
  });
  const body = await response.text();
  if (!response.ok) throw new Error(body || 'Falha ao acessar o banco de dados.');
  return body ? JSON.parse(body) : null;
}
export async function GET() {
  if (!configured) { const reservedCount = getDemoCards().filter(card => card.status !== 'expired').length; return NextResponse.json([{ ...DEMO_BINGO, availableCount: DEMO_BINGO.boardSize - reservedCount, reservedCount }]); }
  try {
    const sessions = await supabase('bingo_sessions?select=*&order=created_at.desc');
    const bookings = await supabase('bingo_cards?select=bingo_id,card_number,status');
    const result = sessions.map((s: any) => {
      const occupied = bookings.filter((b: any) => b.bingo_id === s.id && b.status !== 'expired');
      return { id:s.id, name:s.name, shortName:s.short_name, description:s.description, cardPrice:Number(s.card_price), boardSize:s.board_size, drawDate:s.draw_date, drawTime:s.draw_time, dateLabel:s.draw_date, capacityLabel:`${s.board_size} cartões`, image:s.image, prizes:s.prizes, rules:s.rules, status:s.status, availableCount: Math.max(0, s.board_size - occupied.length), reservedCount: occupied.length };
    });
    return NextResponse.json(result);
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro interno' }, { status: configured ? 500 : 503 }); }
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, description, cardPrice, boardSize, drawDate, drawTime, image, prizes, rules } = body;
    if (!name?.trim() || !description?.trim() || !(Number(cardPrice) > 0) || !(Number(boardSize) >= 1) || !drawDate || !drawTime) {
      return NextResponse.json({ error: 'Preencha nome, descrição, valor, quantidade e data/horário do sorteio.' }, { status: 400 });
    }
    const rows = await supabase('bingo_sessions', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({
      name: name.trim(), short_name: name.trim().slice(0, 24), description: description.trim(),
      card_price: Number(cardPrice), board_size: Math.floor(Number(boardSize)), draw_date: drawDate, draw_time: drawTime,
      image: image || '/images/casa-sao-domingos-savio.png', prizes: prizes || '', rules: rules || '', status: 'Aberto',
    }) });
    return NextResponse.json(rows[0], { status: 201 });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro ao cadastrar bingo' }, { status: 500 }); }
}
