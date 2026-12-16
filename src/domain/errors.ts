export type FieldErrors = Record<string, string>;

export class ValidationError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors: FieldErrors = {},
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

/** Falha ao gravar (ex.: armazenamento do navegador cheio). */
export class PersistenceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PersistenceError';
  }
}

/** O gateway de pagamento ainda não foi configurado (credenciais/provedor). */
export class PaymentNotConfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PaymentNotConfiguredError';
  }
}
