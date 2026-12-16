'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PersistenceError, ValidationError, type FieldErrors } from '@/domain/errors';
import { useToast } from '@/presentation/providers/ToastProvider';

interface Options<V> {
  initial: V;
  /** Executa o caso de uso de criação; deve lançar ValidationError/PersistenceError em caso de falha. */
  submit: (values: V) => Promise<unknown>;
  successMessage: string;
  redirectTo: string;
}

/** Estado, erros por campo, carregamento e feedback comuns aos formulários de cadastro. */
export function useCreateForm<V extends Record<string, string>>({ initial, submit, successMessage, redirectTo }: Options<V>) {
  const router = useRouter();
  const toast = useToast();
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const setField = useCallback(<K extends keyof V>(key: K, value: V[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as string]) return prev;
      const { [key as string]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (saving) return;
      setSaving(true);
      try {
        await submit(values);
        toast.success(successMessage);
        router.push(redirectTo);
      } catch (error) {
        if (error instanceof ValidationError) {
          setErrors(error.fieldErrors);
          toast.error(error.message);
          const first = Object.keys(error.fieldErrors)[0];
          if (first) document.getElementById(`field-${first}`)?.focus();
        } else if (error instanceof PersistenceError) {
          toast.error(error.message);
        } else {
          toast.error('Não foi possível salvar. Tente novamente.');
        }
        setSaving(false);
      }
    },
    [saving, submit, values, toast, router, successMessage, redirectTo],
  );

  return { values, errors, saving, setField, handleSubmit };
}
