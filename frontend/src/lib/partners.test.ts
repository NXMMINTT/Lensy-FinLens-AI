import { describe, expect, it } from "vitest";

import { canConnect, PARTNER_ROWS, PARTNERS } from "./partners";

describe("Partner Gateway", () => {
  it("assumes nothing the partner has not confirmed: role, services, benefits and how to connect stay empty", () => {
    for (const p of PARTNERS) for (const r of PARTNER_ROWS) expect(p[r.key], `${p.id} ${r.key}`).toBeNull();
  });

  it("cannot connect to a partner until every row is confirmed", () => {
    expect(PARTNERS.every((p) => !canConnect(p))).toBe(true);
    const confirmed = { ...PARTNERS[0], role: "r", services: "s", benefits: "b", connect: "c" };
    expect(canConnect(confirmed)).toBe(true);
  });
});
