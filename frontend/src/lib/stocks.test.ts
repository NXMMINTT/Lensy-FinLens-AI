import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { parseCsv } from "./csv";
import { getStocks, STOCK_FIGURES, stockAsOfDates } from "./stocks";

const ROOT = process.cwd();
const rows = parseCsv(fs.readFileSync(path.join(ROOT, "data", "stocks", "stocks.csv"), "utf8"));
const stocks = getStocks();
const COLUMN: Record<string, string> = {
  closePrice: "closePrice_THB",
  marketCap: "marketCap_MB",
  pe: "pe",
  pbv: "pbv",
  dividendYield: "dividendYield_pct",
  beta: "beta",
  ytdChange: "ytdChange_pct",
  freeFloat: "freeFloat_pct",
  lastDividend: "lastDividend_THB",
};

describe("stocks (data/stocks/stocks.csv)", () => {
  it("loads all 20 stocks with their as-of date", () => {
    expect(stocks).toHaveLength(20);
    expect(stockAsOfDates(stocks)).toEqual(["2026-11-05"]);
  });

  it("keeps every figure exactly as written in the file", () => {
    for (const row of rows) {
      const s = stocks.find((x) => x.symbol === row.symbol)!;
      for (const k of STOCK_FIGURES) {
        const raw = row[COLUMN[k]];
        if (raw === "") expect(s.figures[k], `${row.symbol} ${k}`).toBeNull();
        else expect(s.figures[k], `${row.symbol} ${k}`).toEqual({ raw, value: Number(raw) });
      }
    }
  });
});

describe("stocks named in a question (for /api/ask)", () => {
  it("are found by their whole code only", async () => {
    const { stocksInQuestion } = await import("./ask");
    expect(stocksInQuestion("P/E ของ PTT แปลว่าอะไร", stocks).map((s) => s.symbol)).toEqual(["PTT"]);
    expect(stocksInQuestion("PTTEP ปันผล", stocks).map((s) => s.symbol)).toEqual(["PTTEP"]);
    expect(stocksInQuestion("SCBMONEY(A) คืออะไร", stocks)).toEqual([]); // "SCB" inside a fund code
  });

  it("go to the model with their real figures, date and source", async () => {
    const { stockFacts } = await import("./ask");
    const f = stockFacts(stocks.find((s) => s.symbol === "PTT")!);
    expect(f.text).toContain("P/E (เท่า) = 8.94");
    expect(f.text).toContain("Dividend Yield (%) = 5.9");
    expect(f.text).toContain("5 พ.ย. 2569");
    expect(f.note).toContain("Settrade");
  });

  it("can be used to explain, never to judge", async () => {
    const { checkAiAnswer, stockFacts, STOCK_NO_JUDGEMENT } = await import("./ask");
    const facts = [stockFacts(stocks.find((s) => s.symbol === "PTT")!)];
    const ok = checkAiAnswer({ type: "general", answer: "P/E ของ PTT ณ 5 พ.ย. 2569 เท่ากับ 8.94 เท่า แปลว่าราคาเป็น 8.94 เท่าของกำไรต่อหุ้นค่ะ", refs: [] }, [], {}, "P/E ของ PTT แปลว่าอะไร", facts);
    expect(ok.answer).toContain("8.94");
    expect(ok.note).toContain("PTT");
    const judged = checkAiAnswer({ type: "general", answer: "P/E 8.94 เท่า ถือว่าหุ้นราคาถูก น่าซื้อค่ะ", refs: [] }, [], {}, "P/E ของ PTT แปลว่าอะไร", facts);
    expect(judged.answer).toBe(STOCK_NO_JUDGEMENT);
    const madeUp = checkAiAnswer({ type: "general", answer: "PTT มี P/E 12.5 เท่าค่ะ", refs: [] }, [], {}, "P/E ของ PTT", facts);
    expect(madeUp.answer).not.toContain("12.5");
  });

  it("asking whether to buy is refused by rule", async () => {
    const { classifyQuestion } = await import("./ask");
    expect(classifyQuestion("ควรซื้อ PTT ไหม")).toBe("advice");
  });
});

describe("public stock pages (no market data source yet)", () => {
  it("get the name, industry and sector only, never a figure", async () => {
    const { stockProfiles } = await import("./stocks");
    for (const p of stockProfiles()) expect(Object.keys(p).sort()).toEqual(["companyName", "industry", "sector", "symbol"]);
  });

  it("the stock page files never read the figures", async () => {
    const fsm = await import("node:fs");
    const pathm = await import("node:path");
    const dir = pathm.join(process.cwd(), "src", "app", "(site)", "stocks");
    const files = fsm.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith(".tsx"));
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) {
      const src = fsm.readFileSync(pathm.join(dir, f), "utf8");
      expect(src, f).not.toMatch(/getStocks|figures|closePrice|marketCap|asOfDate/);
      expect(src, f).toContain("MARKET_NOT_CONNECTED");
    }
  });
});

describe("stock answers always say the date and source of the figures (web and LINE)", () => {
  const ptt = () => stocks.find((s) => s.symbol === "PTT")!;

  it("the source line has the date, Settrade, and 'not today's price'", async () => {
    const { stockSourceLine } = await import("./ask");
    const line = stockSourceLine([ptt()], ptt().asOfDate);
    expect(line).toContain("5 พ.ย. 2569");
    expect(line).toContain("จาก Settrade");
    expect(line).toContain("ไม่ใช่ราคาปัจจุบัน");
  });

  it("uses the NAV rule: stale after 7 days", async () => {
    const { stockSourceLine } = await import("./ask");
    const { NAV_STALE_LABEL } = await import("./nav");
    const s = { symbol: "PTT", asOfDate: "2026-11-05" };
    expect(stockSourceLine([s], "2026-11-12")).not.toContain(NAV_STALE_LABEL);
    expect(stockSourceLine([s], "2026-11-13")).toContain(NAV_STALE_LABEL);
  });

  it("every answer the figures went into ends with that line; refusals and replaced answers do not need it", async () => {
    const { checkAiAnswer, stockFacts, stockSourceLine, withStockSource, STOCK_NO_JUDGEMENT } = await import("./ask");
    const facts = [stockFacts(ptt())];
    const today = "2026-11-06";
    const line = stockSourceLine([ptt()], today);
    const answers = [
      { type: "general", answer: "P/E ของ PTT เท่ากับ 8.94 เท่าค่ะ", refs: [] },
      { type: "general", answer: "Dividend Yield ของ PTT คือ 5.9% ค่ะ", refs: [] },
      { type: "general", answer: "P/E คือราคาหารด้วยกำไรต่อหุ้นค่ะ", refs: [] },
    ];
    for (const a of answers) {
      const res = withStockSource(checkAiAnswer(a, [], {}, "PTT", facts), [ptt()], today);
      expect(res.answer.endsWith(line), res.answer).toBe(true);
    }
    const judged = withStockSource(checkAiAnswer({ type: "general", answer: "หุ้นราคาถูก น่าซื้อค่ะ", refs: [] }, [], {}, "PTT", facts), [ptt()], today);
    expect(judged.answer).toBe(STOCK_NO_JUDGEMENT);
    // no stock in the question: the answer is left as it is
    const plain = { kind: "ai" as const, answer: "คำตอบ", refs: [] };
    expect(withStockSource(plain, [], today)).toBe(plain);
  });

  it("the web chat and LINE both answer through the service that adds the line", () => {
    const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p), "utf8");
    expect(read("src", "lib", "askService.ts")).toMatch(/withStockSource\(checkAiAnswer\(/);
    expect(read("src", "app", "api", "ask", "route.ts")).toContain("answerQuestion");
    expect(read("src", "app", "api", "line", "webhook", "route.ts")).toContain("answerQuestion");
  });
});

describe("no SETSMART data, ever", () => {
  it("no code fetches from SETSMART and no stock row cites it", () => {
    const root = path.join(process.cwd(), "src");
    const files = (fs.readdirSync(root, { recursive: true }) as string[]).map(String).filter((f) => /\.(tsx?|jsx?|json)$/.test(f) && !/\.test\./.test(f));
    for (const f of files) expect(fs.readFileSync(path.join(root, f), "utf8"), f).not.toMatch(/setsmart\.com|setsmart\s*api/i);
    for (const s of stocks) expect(s.sourceUrl ?? "", s.symbol).not.toMatch(/setsmart/i);
  });

  it("the public stock pages never read the stock figures", () => {
    for (const p of [["stocks", "page.tsx"], ["stocks", "[symbol]", "page.tsx"]]) {
      const src = fs.readFileSync(path.join(process.cwd(), "src", "app", "(site)", ...p), "utf8");
      expect(src, p.join("/")).not.toMatch(/getStocks|stockFacts|figures|closePrice/);
    }
  });
});
