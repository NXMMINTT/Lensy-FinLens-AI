import fs from "node:fs";
import path from "node:path";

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
  it("yearly prices follow the brief's prototype table (12 × monthly), Free stays free", async () => {
    const { MEMBER_PLANS, memberPriceText } = await import("./plans");
    expect(MEMBER_PLANS.map((p) => memberPriceText(p, "yearly"))).toEqual(["ฟรี", "฿29,880 / ปี", "฿59,880 / ปี", "฿588,000+ / ปี"]);
  });

  it("formats a yearly price once one is set, keeping Enterprise's '+'", async () => {
    const { MEMBER_PLANS, memberPriceText } = await import("./plans");
    const ent = MEMBER_PLANS.find((p) => p.id === "enterprise")!;
    expect(memberPriceText({ ...ent, yearly: 500000 }, "yearly")).toBe("฿500,000+ / ปี");
  });
});

describe("price accuracy across the site (checklist 40)", () => {
  const root = path.join(process.cwd(), "src");
  const ui = (fs.readdirSync(root, { recursive: true }) as string[]).map(String).filter((f) => /\.tsx$/.test(f) && !/\.test\./.test(f));

  it("no page types a price by hand: every paid price comes from lib/plans.ts", () => {
    for (const f of ui) {
      const s = fs.readFileSync(path.join(root, f), "utf8");
      expect(s, f).not.toMatch(/฿\s?[1-9]|\b(2,?490|4,?990|49,?000)\b/);
    }
  });

  it("every page that shows a member price also shows 'ราคาข้อเสนอ ยังไม่เปิดขาย'", () => {
    const showing = ui.filter((f) => fs.readFileSync(path.join(root, f), "utf8").includes("memberPriceText("));
    expect(showing.length).toBeGreaterThan(0);
    for (const f of showing) expect(fs.readFileSync(path.join(root, f), "utf8"), f).toContain("{PROPOSAL_LABEL}");
  });

  it("checkout shows the same price as the pricing page for each plan and period", async () => {
    const { MEMBER_PLANS, memberPriceText, PRICE_PENDING } = await import("./plans");
    const checkout = fs.readFileSync(path.join(root, "app", "(site)", "checkout", "page.tsx"), "utf8");
    expect(checkout).toMatch(/memberPriceText\(plan, billing\)/);
    for (const p of MEMBER_PLANS.filter((x) => x.id !== "free")) {
      expect(p.yearly).toBe(p.monthly === null ? null : p.monthly * 12);
      expect(memberPriceText(p, "yearly")).not.toContain(PRICE_PENDING);
    }
  });
});
