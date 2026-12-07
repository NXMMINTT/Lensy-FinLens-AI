/**
 * LINE and the website use the same data (brief checklist): for every fund, the LINE fund card shows
 * the same total yearly cost and the same baht figure as the website's compare/calculator data, which
 * come from the same files (getVerifiedFunds) and the same formula (trueCost).
 */
import { describe, expect, it } from "vitest";

import { toCompareFund } from "../compare";
import { getVerifiedFunds } from "../funds";
import { baht, pct } from "../money";
import { DEFAULT_ANNUAL_RETURN, trueCost } from "../trueCost";
import { fundCard } from "./flex";

describe("LINE and website show the same figures", () => {
  for (const f of getVerifiedFunds()) {
    it(f.code, () => {
      const web = toCompareFund(f);
      const card = JSON.stringify(fundCard(f));
      if (web.annualCostRate === null) {
        expect(card).toContain("ไม่พบข้อมูล");
        return;
      }
      expect(card).toContain(pct(web.annualCostRate));
      // the website's calculator with the LINE card's example: 100,000 baht, 10 years, 6% a year
      const r = trueCost({ principal: 100_000, years: 10, annualReturn: DEFAULT_ANNUAL_RETURN, frontEnd: web.frontEndRate ?? 0, backEnd: web.backEndRate ?? 0, annualCost: web.annualCostRate });
      expect(card).toContain(baht(r.feeCost));
    });
  }
});
