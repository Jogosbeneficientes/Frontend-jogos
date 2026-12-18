export interface ParticipantData {
  name: string;
  email: string;
}

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export const isValidEmail = (email: string): boolean => EMAIL_PATTERN.test(email.trim());

export const isValidCpf = (cpf: string): boolean => {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  const digit = (base: string, initialWeight: number): number => {
    let sum = 0;
    for (let i = 0; i < base.length; i++) sum += Number(base[i]) * (initialWeight - i);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return digit(digits.slice(0, 9), 10) === Number(digits[9])
    && digit(digits.slice(0, 10), 11) === Number(digits[10]);
};

export const isValidParticipant = ({ name, email }: ParticipantData): boolean =>
  name.trim().length > 0 && isValidEmail(email);
