import { RAFFLE_MAX_NUMBERS, RAFFLE_MIN_NUMBERS } from '../entities/raffle';
import { validateClosingDate, validateText, type FieldErrors } from './common';

export interface RaffleInput {
  title: string;
  image?: string;
  description: string;
  prize: string;
  prizeDetails: string;
  price: number;
  total: number;
  closesAt: string;
  drawInfo?: string;
  organizerContact?: string;
}

export function validateRaffleInput(input: RaffleInput, today: string): FieldErrors {
  const errors: FieldErrors = {};
  const set = (key: keyof RaffleInput, message?: string) => { if (message) errors[key] = message; };

  set('title', validateText(input.title, 'o título da rifa', 3, 80));
  set('description', validateText(input.description, 'a descrição', 10, 600));
  set('prize', validateText(input.prize, 'o prêmio', 2, 80));
  set('prizeDetails', validateText(input.prizeDetails, 'as informações do prêmio', 5, 600));

  if (!Number.isFinite(input.price) || input.price <= 0) errors.price = 'Informe um valor maior que zero.';
  else if (input.price > 100000) errors.price = 'Valor muito alto.';

  if (!Number.isInteger(input.total)) errors.total = 'Informe a quantidade de números.';
  else if (input.total < RAFFLE_MIN_NUMBERS || input.total > RAFFLE_MAX_NUMBERS) {
    errors.total = `Use entre ${RAFFLE_MIN_NUMBERS} e ${RAFFLE_MAX_NUMBERS} números.`;
  }

  set('closesAt', validateClosingDate(input.closesAt, today));
  if (input.drawInfo && input.drawInfo.length > 300) errors.drawInfo = 'Use no máximo 300 caracteres.';
  if (input.organizerContact && input.organizerContact.length > 120) errors.organizerContact = 'Use no máximo 120 caracteres.';
  return errors;
}
