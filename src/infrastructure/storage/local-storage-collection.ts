import { PersistenceError } from '@/domain/errors';

/**
 * Coleção persistida em localStorage, com dados iniciais (seeds) na primeira leitura.
 * Só toca em `window` dentro dos métodos, então importar no servidor é seguro.
 */
export class LocalStorageCollection<T extends { id: string }> {
  constructor(
    private readonly key: string,
    private readonly seeds: readonly T[],
  ) {}

  readAll(): T[] {
    if (typeof window === 'undefined') return [...this.seeds];
    try {
      const raw = window.localStorage.getItem(this.key);
      if (raw === null) {
        this.trySeed();
        return [...this.seeds];
      }
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as T[];
    } catch {
      /* dados corrompidos: volta aos dados iniciais */
    }
    return [...this.seeds];
  }

  writeAll(items: T[]): void {
    try {
      window.localStorage.setItem(this.key, JSON.stringify(items));
    } catch {
      throw new PersistenceError(
        'Não foi possível salvar no navegador (armazenamento cheio ou bloqueado). Tente uma imagem menor.',
      );
    }
  }

  append(item: T): void {
    this.writeAll([...this.readAll(), item]);
  }

  private trySeed(): void {
    try {
      this.writeAll([...this.seeds]);
    } catch {
      /* sem persistência: segue só com os dados iniciais */
    }
  }
}
