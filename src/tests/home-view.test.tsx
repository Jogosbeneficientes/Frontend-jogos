import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomeView } from '@/presentation/features/home/HomeView';

const SUMMARY = {
  totalArrecadado: 123456,
  rifasAtivas: 4,
  bingosAtivos: 2,
  vaquinhasAtivas: 3,
  destaque: { id: 18, titulo: 'Ajude a Casa', percentual: 76 },
};

test('homepage renders the live summary values and featured fundraiser from the API', async () => {
  const originalFetch = globalThis.fetch;
  let requestedUrl = '';
  globalThis.fetch = async (input) => {
    requestedUrl = String(input);
    return new Response(JSON.stringify(SUMMARY), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const markup = renderToStaticMarkup(await HomeView());
    assert.match(requestedUrl, /\/resumo$/);
    assert.match(markup, /1\.234,56/);
    assert.match(markup, /Rifas ativas/);
    assert.match(markup, /Bingos ativos/);
    assert.match(markup, /Vaquinhas ativas/);
    assert.match(markup, /href="\/vaquinha\/18"/);
    assert.match(markup, /Ajude a Casa/);
    assert.match(markup, /aria-valuenow="76"/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('homepage shows a visible unavailable state instead of fabricated indicators on API failure', async () => {
  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  globalThis.fetch = async () => {
    throw new Error('backend unavailable');
  };
  console.error = () => undefined;

  try {
    const markup = renderToStaticMarkup(await HomeView());
    assert.match(markup, /Indicadores indisponíveis/);
    assert.match(markup, /Tente novamente mais tarde/);
    assert.doesNotMatch(markup, /Rifas solidárias|Bingo beneficente/);
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
  }
});

test('homepage rejects malformed summary data instead of rendering incomplete indicators', async () => {
  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ totalArrecadado: '123456' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  console.error = () => undefined;

  try {
    const markup = renderToStaticMarkup(await HomeView());
    assert.match(markup, /Indicadores indisponíveis/);
    assert.doesNotMatch(markup, /Total arrecadado|Rifas ativas/);
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
  }
});
