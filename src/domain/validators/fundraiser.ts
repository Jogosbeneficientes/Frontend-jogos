import { validateClosingDate, validateText, type FieldErrors } from './common';

export interface FundraiserInput {
  title: string;
  image?: string;
  description: string;
  purpose: string;
  goal: number;
  closesAt: string;
}

export function validateFundraiserInput(input: FundraiserInput, today: string): FieldErrors {
  const errors: FieldErrors = {};
  const set = (key: keyof FundraiserInput, message?: string) => { if (message) errors[key] = message; };

  set('title', validateText(input.title, 'o nome da vaquinha', 3, 80));
  set('description', validateText(input.description, 'a descrição', 10, 800));
  set('purpose', validateText(input.purpose, 'a finalidade da arrecadação', 10, 500));

  if (!Number.isFinite(input.goal) || input.goal <= 0) errors.goal = 'Informe uma meta maior que zero.';
  else if (input.goal > 100_000_000) errors.goal = 'Meta muito alta.';

  set('closesAt', validateClosingDate(input.closesAt, today));
  return errors;
}
