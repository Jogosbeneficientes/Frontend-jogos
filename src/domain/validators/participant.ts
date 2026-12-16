export interface ParticipantData {
  name: string;
  email: string;
}

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export const isValidEmail = (email: string): boolean => EMAIL_PATTERN.test(email.trim());

export const isValidParticipant = ({ name, email }: ParticipantData): boolean =>
  name.trim().length > 0 && isValidEmail(email);
