import { describe, expect, it } from "vitest";

import { answerQuestion } from "./askService";
import { getFund } from "./funds";
import { isNewsQuestion, NEWS, NEWS_NOT_CONNECTED, newsById, newsHref } from "./news";

describe("news", () => {
  it("shows no news until a source is connected (never sample items)", () => {
    expect(NEWS).toEqual([]);
  });

  it("spots news questions", () => {
    expect(isNewsQuestion("ข่าวล่าสุดของกองทุนนี้มีอะไรบ้าง?")).toBe(true);
    expect(isNewsQuestion("any news on KFUS?")).toBe(true);
    expect(isNewsQuestion("วันนี้มีอะไรเปลี่ยนไป")).toBe(true);
    expect(isNewsQuestion("ค่าใช้จ่ายกองทุนนี้เท่าไร?")).toBe(false);
  });

  it("answers a news question the same way on the web and in LINE, without the model", async () => {
    // both /api/ask and the LINE webhook call answerQuestion
    const res = await answerQuestion([getFund("KFUS-A")!], "ข่าวล่าสุดของกองทุนนี้มีอะไรบ้าง?");
    expect(res).toEqual({ kind: "ai", answer: NEWS_NOT_CONNECTED, refs: [] });
  });

  it("a news detail link finds its item, and finds nothing while no source is connected", () => {
    const item = { id: "n 1", kind: "fund" as const, subjects: ["KFUS-A"], title: "t", whatToKnow: "w", sourceName: "s", sourceUrl: "https://example.com", publishedAt: "2026-12-01T09:00:00+07:00", license: "l" };
    expect(newsById("n 1", [item])).toBe(item);
    expect(newsHref("n 1")).toBe("/news/n%201");
    expect(newsById("anything")).toBeUndefined();
  });

  it("still refuses advice first", async () => {
    const res = await answerQuestion([getFund("KFUS-A")!], "ข่าวแบบนี้ควรซื้อกองไหนดี");
    expect(res.kind).toBe("refusal");
  });
});
