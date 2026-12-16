'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

/** Executa o caso de uso de envio e segue para a tela de pagamento. */
export function useCheckout() {
  const router = useRouter();

  return useCallback(
    (submit: () => unknown) => {
      submit();
      router.push('/pagamento');
    },
    [router],
  );
}
