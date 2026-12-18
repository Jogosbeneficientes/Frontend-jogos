import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isValidCpf } from '@/domain/validators/participant';

test('validates Brazilian CPF check digits and rejects repeated digits', () => {
  assert.equal(isValidCpf('529.982.247-25'), true);
  assert.equal(isValidCpf('52998224724'), false);
  assert.equal(isValidCpf('111.111.111-11'), false);
  assert.equal(isValidCpf('1234567890'), false);
});
