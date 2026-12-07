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
