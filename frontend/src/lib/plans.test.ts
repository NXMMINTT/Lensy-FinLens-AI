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

describe("brief V2 membership plans", () => {
  it("are the four plans of the brief, in its order, with its monthly prices", async () => {
    const { MEMBER_PLANS, memberPriceText } = await import("./plans");
    expect(MEMBER_PLANS.map((p) => p.name)).toEqual(["Free", "Premium", "Professional", "Enterprise"]);
    expect(MEMBER_PLANS.map((p) => memberPriceText(p, "monthly"))).toEqual(["ฟรี", "฿2,490 / เดือน", "฿4,990 / เดือน", "฿49,000+ / เดือน"]);
  });

  it("assume no rights for Premium, and the comparison has a cell for every plan", async () => {
    const { MEMBER_PLANS, RIGHTS } = await import("./plans");
    expect(MEMBER_PLANS.find((p) => p.id === "premium")!.features).toBeNull();
    for (const r of RIGHTS) {
      expect(Object.keys(r.cells).sort(), r.label).toEqual(["enterprise", "free", "premium", "professional"]);
      expect(r.cells.premium, r.label).toBeNull();
    }
  });

  it("keep Trinity Indicators apart, priced by Trinity", () => {
    const t = PLANS.find((p) => p.id === "indicator")!;
    expect(priceText(t, "monthly")).toBe(PRICE_PENDING);
  });
});

describe("monthly / yearly", () => {
  it("the brief gives no yearly price: every paid plan reads 'รอยืนยัน' yearly, Free stays free", async () => {
    const { MEMBER_PLANS, memberPriceText } = await import("./plans");
    expect(MEMBER_PLANS.map((p) => memberPriceText(p, "yearly"))).toEqual(["ฟรี", PRICE_PENDING, PRICE_PENDING, PRICE_PENDING]);
  });

  it("formats a yearly price once one is set, keeping Enterprise's '+'", async () => {
    const { MEMBER_PLANS, memberPriceText } = await import("./plans");
    const ent = MEMBER_PLANS.find((p) => p.id === "enterprise")!;
    expect(memberPriceText({ ...ent, yearly: 500000 }, "yearly")).toBe("฿500,000+ / ปี");
  });
});
