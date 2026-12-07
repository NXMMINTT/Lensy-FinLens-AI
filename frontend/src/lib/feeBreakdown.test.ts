import { describe, expect, it } from "vitest";

import { feeBreakdown } from "./feeBreakdown";
import { trueCost, type TrueCostInput } from "./trueCost";

const run = (i: TrueCostInput) => feeBreakdown(i, trueCost(i));

describe("feeBreakdown", () => {
  it("adds back up to trueCost's feeCost", () => {
    for (const i of [
      { principal: 100_000, years: 10, annualReturn: 0.05, frontEnd: 0, backEnd: 0, annualCost: 0.012 },
      { principal: 250_000, years: 25, annualReturn: 0.06, frontEnd: 0.015, backEnd: 0.01, annualCost: 0.0209 },
      { principal: 1_000, years: 1, annualReturn: 0.02, frontEnd: 0, backEnd: 0.005, annualCost: 0.004 },
    ]) {
      const r = trueCost(i);
      const b = feeBreakdown(i, r);
      expect(b.paid + b.lostGrowth).toBeCloseTo(r.feeCost, 6);
      expect(b.frontEndFee + b.annualFees + b.backEndFee).toBeCloseTo(b.paid, 6);
    }
  });

  it("has no lost growth when there is no return", () => {
    const b = run({ principal: 100_000, years: 5, annualReturn: 0, frontEnd: 0.01, backEnd: 0.01, annualCost: 0.01 });
    expect(b.lostGrowth).toBeCloseTo(0, 6);
  });

  it("matches the brief's example: 100,000 baht, 10 years, 5% before costs, 1.20% a year", () => {
    const i = { principal: 100_000, years: 10, annualReturn: 0.05, frontEnd: 0, backEnd: 0, annualCost: 0.012 };
    const r = trueCost(i);
    expect(Math.round(r.gross)).toBe(162_889);
    // the same figures as the brief: ฿162,889 before costs, ฿144,365 after, ฿18,524 difference
    expect(Math.round(r.end)).toBe(144_365);
    expect(Math.round(r.feeCost)).toBe(18_524);
    const b = feeBreakdown(i, r);
    expect(b.paid).toBeGreaterThan(0);
    expect(b.lostGrowth).toBeGreaterThan(0);
  });
});
