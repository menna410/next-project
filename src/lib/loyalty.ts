/** 1 point per whole dollar of order total (after tax/shipping), minimum 1 point per order. */
export function pointsEarnedForOrder(total: number): number {
  const t = Number.isFinite(total) ? total : 0;
  return Math.max(1, Math.floor(t));
}
