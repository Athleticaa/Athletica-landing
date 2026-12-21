import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decideRegistration, nextSeat } from './_logic.ts';

test('nextSeat picks lowest free seat and null when full', () => {
  assert.equal(nextSeat([], 60), 1);
  assert.equal(nextSeat([1, 2, 4], 60), 3);
  assert.equal(nextSeat(Array.from({ length: 60 }, (_, i) => i + 1), 60), null);
});
test('new founding signup gets a seat', () => {
  assert.deepEqual(decideRegistration(null, 'founding', [1], 60),
    { action: 'insert', registration_type: 'founding', seat_number: 2, upgraded: false });
});
test('new founding signup auto-closes to waitlist at 60', () => {
  const full = Array.from({ length: 60 }, (_, i) => i + 1);
  assert.deepEqual(decideRegistration(null, 'founding', full, 60),
    { action: 'insert', registration_type: 'waitlist', seat_number: null, upgraded: false });
});
test('existing waitlist upgrades to founding in place', () => {
  assert.deepEqual(
    decideRegistration({ registration_type: 'waitlist', seat_number: null }, 'founding', [1, 2], 60),
    { action: 'upgrade', registration_type: 'founding', seat_number: 3, upgraded: true });
});
test('existing waitlist stays waitlist when founding full', () => {
  const full = Array.from({ length: 60 }, (_, i) => i + 1);
  assert.equal(decideRegistration({ registration_type: 'waitlist', seat_number: null }, 'founding', full, 60).action, 'already');
});
test('existing founding is idempotent, never downgraded', () => {
  assert.deepEqual(
    decideRegistration({ registration_type: 'founding', seat_number: 7 }, 'waitlist', [7], 60),
    { action: 'already', registration_type: 'founding', seat_number: 7, upgraded: false });
});
test('plain waitlist insert and repeat', () => {
  assert.equal(decideRegistration(null, 'waitlist', [], 60).action, 'insert');
  assert.equal(decideRegistration({ registration_type: 'waitlist', seat_number: null }, 'waitlist', [], 60).action, 'already');
});
