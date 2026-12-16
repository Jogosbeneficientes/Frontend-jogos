'use client';

import { useCallback, useState } from 'react';

export function useNumberSelection() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = useCallback((n: number) => {
    setSelected((current) =>
      current.includes(n) ? current.filter((x) => x !== n) : [...current, n],
    );
  }, []);

  const isSelected = useCallback((n: number) => selected.includes(n), [selected]);

  return { selected, toggle, isSelected };
}
