/**
 * Splits trueCost()'s feeCost into the two things the Fee X-Ray Calculator shows (brief 04):
 *
 *   paid        = front-end fee + every year's annual cost + back-end fee, in baht, as charged
 *   lostGrowth  = feeCost − paid: the return that the money taken as fees would have earned
 *
 * It reads the yearly values trueCost() already worked out and never recalculates them, so the
 * audited formula in trueCost.ts stays the only one: paid + lostGrowth === feeCost, always.
 */
import type { TrueCostInput, TrueCostResult } from "./trueCost";

export type FeeBreakdown = { paid: number; lostGrowth: number; frontEndFee: number; annualFees: number; backEndFee: number };

export function feeBreakdown(input: TrueCostInput, result: TrueCostResult): FeeBreakdown {
  const { principal, annualReturn, frontEnd, backEnd, annualCost } = input;
  const frontEndFee = principal * frontEnd;
  let annualFees = 0;
  // year t: the value grows first, then the annual cost is taken from it (as in trueCost)
  for (let t = 1; t < result.values.length; t++) annualFees += result.values[t - 1] * (1 + annualReturn) * annualCost;
  const backEndFee = result.values[result.values.length - 1] * backEnd;
  const paid = frontEndFee + annualFees + backEndFee;
  return { paid, lostGrowth: result.feeCost - paid, frontEndFee, annualFees, backEndFee };
}
