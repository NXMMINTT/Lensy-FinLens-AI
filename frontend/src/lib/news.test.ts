import { describe, expect, it } from "vitest";

import { answerQuestion } from "./askService";
import { getFund } from "./funds";
import { isNewsQuestion, NEWS, NEWS_NOT_CONNECTED, newsAbout, newsById, newsHref, subjectLinks, type NewsItem } from "./news";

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

describe("news linked to assets (Asset ID)", () => {
  const known = { funds: ["KFUS-A"], stocks: ["PTT", "AOT"] };
  const item = (id: string, subjects: string[], publishedAt: string): NewsItem => ({
    id,
    kind: "stock",
    subjects,
    title: id,
    whatToKnow: "",
    sourceName: "src",
    sourceUrl: "https://example.test",
    publishedAt,
    license: "test",
  });

  it("links each subject to its fund or stock page, and leaves an unknown one unlinked", () => {
    expect(subjectLinks(item("a", ["ptt", "fund:KFUS-A", "SET50"], "2026-11-01T00:00:00Z"), known)).toEqual([
      { label: "PTT", href: "/stocks/PTT" },
      { label: "KFUS-A", href: "/funds/KFUS-A" },
      { label: "SET50", href: null },
    ]);
  });

  it("finds the news about one asset, newest first, whichever way the subject is written", () => {
    const items = [item("old", ["PTT"], "2026-10-01T00:00:00Z"), item("other", ["AOT"], "2026-11-02T00:00:00Z"), item("new", ["stock:ptt"], "2026-11-03T00:00:00Z")];
    expect(newsAbout({ kind: "stock", id: "PTT" }, known, items).map((n) => n.id)).toEqual(["new", "old"]);
    expect(newsAbout({ kind: "fund", id: "KFUS-A" }, known, items)).toEqual([]);
  });
});
