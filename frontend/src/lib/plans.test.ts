import { describe, expect, it } from "vitest";

import { PLANS, priceText, PRICE_PENDING } from "./plans";

describe("plans", () => {
  it("keeps the free plan free, monthly and yearly", () => {
    const free = PLANS.find((p) => p.id === "free")!;
    expect(priceText(free, "monthly")).toBe("ฟรี");
    expect(priceText(free, "yearly")).toBe("ฟรี");
  });

  it("shows no paid price until one is confirmed", () => {
    for (const p of PLANS.filter((x) => x.id !== "free")) {
      expect(priceText(p, "monthly")).toBe(PRICE_PENDING);
      expect(priceText(p, "yearly")).toBe(PRICE_PENDING);
    }
  });

  it("formats a confirmed price per period", () => {
    expect(priceText({ ...PLANS[1], monthly: 990, yearly: 9900 }, "monthly")).toBe("฿990 / เดือน");
    expect(priceText({ ...PLANS[1], monthly: 990, yearly: 9900 }, "yearly")).toBe("฿9,900 / ปี");
  });
});
