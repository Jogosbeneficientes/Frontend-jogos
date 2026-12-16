'use client';

import { useMemo, useState } from 'react';
import { isValidParticipant } from '@/domain/validators/participant';

export function useParticipantForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const participant = useMemo(() => ({ name, email }), [name, email]);
  const isValid = isValidParticipant(participant);

  return { name, email, setName, setEmail, participant, isValid };
}
