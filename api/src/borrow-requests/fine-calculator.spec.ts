import { describe, expect, it } from 'vitest';
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const due = new Date('2026-12-01T12:00:00.000Z');
  it('returns zero for an on-time return', () => expect(calculateFine(due, due, 50)).toBe(0));
  it('calculates a late return fee and rounds partial days up', () => expect(calculateFine(due, new Date('2026-12-03T11:00:00.000Z'), 50)).toBe(100));
});
