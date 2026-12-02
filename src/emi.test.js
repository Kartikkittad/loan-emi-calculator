import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, validate } from './emi.js';

test('standard EMI', () => {
  const { emi, totalInterest } = calculateEmi(1000000, 10, 240);
  assert.equal(emi.toFixed(2), '9650.22');
  assert.equal(Math.round(totalInterest), 1316052);
});

test('zero interest', () => {
  const { emi, totalInterest } = calculateEmi(12000, 0, 12);
  assert.equal(emi, 1000);
  assert.equal(totalInterest, 0);
});

test('validation', () => {
  assert.deepEqual(validate({ amount: '500000', rate: '8.5', tenure: '60' }), {});
  const e = validate({ amount: '', rate: '-1', tenure: '12.5' });
  assert.ok(e.amount && e.rate && e.tenure);
});
