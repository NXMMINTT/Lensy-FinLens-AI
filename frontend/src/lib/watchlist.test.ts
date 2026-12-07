import { describe, expect, it } from "vitest";

import { changesSince, parseWatchlist, serializeWatchlist, WATCHLIST_MAX } from "./watchlist";

const d = (iso: string) => iso;

describe("watchlist", () => {
  it("round-trips and ignores anything it does not recognise", () => {
    const items = [{ code: "KFUS-A", addedAt: "2026-12-07", seen: { asOf: "2026-09-30", cost: 0.0209, risk: 6 } }];
    expect(parseWatchlist(serializeWatchlist(items))).toEqual(items);
    expect(parseWatchlist(null)).toEqual([]);
    expect(parseWatchlist("not json")).toEqual([]);
    expect(parseWatchlist(JSON.stringify({ v: 2, items }))).toEqual([]);
    expect(parseWatchlist(JSON.stringify({ v: 1, items: [{ nope: 1 }] }))).toEqual([]);
  });

  it("keeps at most WATCHLIST_MAX funds", () => {
    const many = Array.from({ length: WATCHLIST_MAX + 5 }, (_, i) => ({ code: `F${i}`, addedAt: "", seen: { asOf: null, cost: null, risk: null } }));
    expect(parseWatchlist(serializeWatchlist(many))).toHaveLength(WATCHLIST_MAX);
  });

  it("reports changes in data date, total cost and risk only", () => {
    const seen = { asOf: "2026-08-31", cost: 0.0209, risk: 6 };
    expect(changesSince(seen, seen, d)).toEqual([]);
    expect(changesSince(seen, { asOf: "2026-09-30", cost: 0.0199, risk: 7 }, d)).toEqual([
      { field: "asOf", from: "2026-08-31", to: "2026-09-30" },
      { field: "cost", from: "2.09%", to: "1.99%" },
      { field: "risk", from: "6/8", to: "7/8" },
    ]);
    expect(changesSince({ asOf: null, cost: null, risk: null }, { asOf: null, cost: null, risk: null }, d)).toEqual([]);
  });
});
