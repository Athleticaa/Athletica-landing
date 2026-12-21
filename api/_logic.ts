export type RegistrationType = 'founding' | 'waitlist';
export interface ExistingRegistration { registration_type: RegistrationType; seat_number: number | null }
export interface Decision {
  action: 'insert' | 'upgrade' | 'already';
  registration_type: RegistrationType;
  seat_number: number | null;
  upgraded: boolean;
}
/** Lowest free seat 1..total, or null when founding is full. */
export function nextSeat(taken: Iterable<number>, total: number): number | null {
  const used = new Set(taken);
  for (let seat = 1; seat <= total; seat++) if (!used.has(seat)) return seat;
  return null;
}
/**
 * Pure seat-allocation decision (unit-tested).
 * - New founding signup: lowest free seat, else auto-close to waitlist.
 * - Existing waitlist re-registering for founding: upgrade in place
 *   (same row, leaves waitlist) if a seat is free; stays waitlist if full.
 * - Existing founding / same-type repeat: unchanged (idempotent).
 */
export function decideRegistration(
  existing: ExistingRegistration | null,
  requested: RegistrationType,
  takenSeats: Iterable<number>,
  total: number,
): Decision {
  if (existing?.registration_type === 'founding') {
    return { action: 'already', registration_type: 'founding', seat_number: existing.seat_number, upgraded: false };
  }
  if (requested === 'founding') {
    const seat = nextSeat(takenSeats, total);
    if (seat !== null) {
      return existing
        ? { action: 'upgrade', registration_type: 'founding', seat_number: seat, upgraded: true }
        : { action: 'insert', registration_type: 'founding', seat_number: seat, upgraded: false };
    }
    // Founding full -> waitlist (new row, or existing waitlist unchanged).
    return existing
      ? { action: 'already', registration_type: 'waitlist', seat_number: null, upgraded: false }
      : { action: 'insert', registration_type: 'waitlist', seat_number: null, upgraded: false };
  }
  return existing
    ? { action: 'already', registration_type: 'waitlist', seat_number: null, upgraded: false }
    : { action: 'insert', registration_type: 'waitlist', seat_number: null, upgraded: false };
}
