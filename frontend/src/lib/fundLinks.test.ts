import { describe, expect, it } from "vitest";

import { pickInitialCodes, toCompareFund } from "./compare";
import { fundLinks } from "./fundLinks";
import { getFund, getVerifiedFunds } from "./funds";

const all = getVerifiedFunds();

describe("fund links (Fund ID across pages)", () => {
  it("every fund page link opens that fund", () => {
    for (const f of all) {
      const code = decodeURIComponent(fundLinks.page(f.code).replace("/funds/", ""));
      expect(getFund(code)?.code).toBe(f.code);
    }
  });

  it("keeps codes with brackets intact through compare and calculator links", () => {
    const codes = ["K-US500X-A(A)", "KFUS-A"];
    for (const href of [fundLinks.compare(codes), fundLinks.calculator(codes)]) {
      const param = new URL(href, "https://x.test").searchParams.get("funds");
      expect(pickInitialCodes(all.map(toCompareFund), param ?? undefined)).toEqual(codes);
    }
  });

  it("hands one fund to chat, Fee X-Ray and news", () => {
    for (const href of [fundLinks.ask(["K-US500X-A(A)"]), fundLinks.feeXRay("K-US500X-A(A)"), fundLinks.news("K-US500X-A(A)")]) {
      expect(new URL(href, "https://x.test").searchParams.get("fund")).toBe("K-US500X-A(A)");
    }
    expect(fundLinks.page("KFUS-A", "sources")).toBe("/funds/KFUS-A#sources");
  });
});
