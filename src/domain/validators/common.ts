import type { FieldErrors } from '../errors';

export type { FieldErrors };

export const isIsoDate = (value: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00`));

export const hasErrors = (errors: FieldErrors): boolean => Object.keys(errors).length > 0;

/** Valida data de encerramento: obrigatória, válida e não anterior a `today`. */
export function validateClosingDate(value: string, today: string): string | undefined {
  if (!value) return 'Informe a data de encerramento.';
  if (!isIsoDate(value)) return 'Data inválida.';
  if (value < today) return 'A data de encerramento não pode estar no passado.';
  return undefined;
}

export function validateText(value: string, label: string, min: number, max: number): string | undefined {
  const length = value.trim().length;
  if (length === 0) return `Informe ${label}.`;
  if (length < min) return `Use pelo menos ${min} caracteres.`;
  if (length > max) return `Use no máximo ${max} caracteres.`;
  return undefined;
}
