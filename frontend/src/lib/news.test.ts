import { describe, expect, it } from "vitest";

import { answerQuestion } from "./askService";
import { getFund } from "./funds";
import { isNewsQuestion, NEWS, NEWS_NOT_CONNECTED } from "./news";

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

  it("still refuses advice first", async () => {
    const res = await answerQuestion([getFund("KFUS-A")!], "ข่าวแบบนี้ควรซื้อกองไหนดี");
    expect(res.kind).toBe("refusal");
  });
});
