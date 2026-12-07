import { describe, expect, it } from "vitest";

import { LIVE_SESSIONS, upcoming } from "./live";

describe("live", () => {
  it("lists no session until the team schedules one", () => {
    expect(LIVE_SESSIONS).toEqual([]);
  });
  it("keeps only sessions still to come, soonest first", () => {
    const s = (id: string, startsAt: string) => ({ id, title: id, startsAt, host: "", tool: "/compare", url: "https://example.org" });
    const now = Date.parse("2026-12-07T00:00:00+07:00");
    expect(upcoming([s("late", "2026-12-20T19:00:00+07:00"), s("past", "2026-12-01T19:00:00+07:00"), s("soon", "2026-12-10T19:00:00+07:00")], now).map((x) => x.id)).toEqual(["soon", "late"]);
  });
});
