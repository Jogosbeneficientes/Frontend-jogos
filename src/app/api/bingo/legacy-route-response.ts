import { NextResponse } from 'next/server';

export function legacyBingoRouteDisabled() {
  return NextResponse.json(
    {
      error: 'Esta API legada de bingo foi desativada. Use o backend integrado em /api/v1/bingos.',
    },
    { status: 410 },
  );
}
