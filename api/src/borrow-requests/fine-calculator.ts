/** Calculate late-return fees. Partial late days count as a full day. */
export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) throw new RangeError('ratePerDay must be a non-negative finite number');
  if (Number.isNaN(dueDate.getTime()) || Number.isNaN(returnDate.getTime())) throw new RangeError('dueDate and returnDate must be valid dates');
  const lateMs = returnDate.getTime() - dueDate.getTime();
  if (lateMs <= 0) return 0;
  return Math.ceil(lateMs / 86_400_000) * ratePerDay;
}
