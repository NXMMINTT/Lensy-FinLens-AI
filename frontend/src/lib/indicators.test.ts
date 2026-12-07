import { describe, expect, it } from "vitest";

import { DETAIL_ROWS, INDICATORS } from "./indicators";

describe("indicator store", () => {
  it("lists the two Trinity indicators, not for sale", () => {
    expect(INDICATORS.map((i) => i.name)).toEqual(["Trinity Ribbon", "Trinity MCDX"]);
    for (const i of INDICATORS) expect(i.status).toBe("not-for-sale");
  });

  it("fills no detail Trinity has not confirmed (price, rights, results …)", () => {
    for (const i of INDICATORS) for (const r of DETAIL_ROWS) expect(i[r.key], `${i.id}.${r.key}`).toBeNull();
  });
});

describe("Trinity rights check", () => {
  it("offers no indicator until owner, licence and price are confirmed", async () => {
    const { canOffer } = await import("./indicators");
    for (const i of INDICATORS) expect(canOffer(i), i.id).toBe(false);
    const base = INDICATORS[0];
    expect(canOffer({ ...base, status: "for-sale", owner: "Trinity", license: "x", priceMonthly: null })).toBe(false);
    expect(canOffer({ ...base, status: "not-for-sale", owner: "Trinity", license: "x", priceMonthly: 1 })).toBe(false);
    expect(canOffer({ ...base, status: "trial", owner: "Trinity", license: "x", priceMonthly: 1 })).toBe(true);
  });

  it("using an indicator needs the server's right, which a demo login never has", async () => {
    const { entitlementsFor } = await import("./entitlement");
    const env = { FINLENS_INDICATOR_MEMBERS: "abc" };
    expect(entitlementsFor({ sub: "abc", demo: false, exp: 0 }, env).indicators).toBe(true);
    expect(entitlementsFor({ sub: "abc", demo: true, exp: 0 }, env).indicators).toBe(false);
    expect(entitlementsFor({ sub: "zzz", demo: false, exp: 0 }, env).indicators).toBe(false);
  });

  it("Data Licensing lists the Trinity rights as still to confirm", async () => {
    const { TRUST_SECTIONS } = await import("./trust");
    expect(TRUST_SECTIONS.find((s) => s.id === "data-licensing")?.pending?.join(" ")).toContain("Trinity Indicators");
  });
});
