/** Client-safe money helpers for the compare page (no file system imports). */

/**
 * First-year cost gap between funds for an amount held the whole year: amount × total yearly cost,
 * each rounded to whole baht, then highest − lowest (the same rounding as feeGapBaht). Funds whose
 * total cannot be worked out are left out; null when fewer than two remain. A simple illustration,
 * not the fee actually charged (that depends on the fund's value each day).
 */
export function firstYearCostGap(amount: number, funds: { annualCostRate: number | null }[]): number | null {
  const shown = funds.filter((f) => f.annualCostRate !== null).map((f) => Math.round(amount * f.annualCostRate!));
  if (shown.length < 2) return null;
  return Math.max(...shown) - Math.min(...shown);
}
