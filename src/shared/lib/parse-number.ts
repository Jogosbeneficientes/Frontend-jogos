/** Aceita "10,50" e "10.50". Retorna NaN quando vazio ou inválido. */
export function parseDecimal(value: string): number {
  const text = value.trim().replace(',', '.');
  return text === '' ? Number.NaN : Number(text);
}
