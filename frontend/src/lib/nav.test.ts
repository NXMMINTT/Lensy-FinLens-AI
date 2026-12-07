import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { toCompareFund } from "./compare";
import { parseCsv } from "./csv";
import { getVerifiedFunds } from "./funds";
import { ALL_COLUMNS, rowToFund } from "./importFunds";
import { bangkokToday, NAV_STALE_DAYS, navAgeDays, navText, navView } from "./nav";
import { FundSchema, type DocSource, type Sourced } from "./schema";

const s = <T,>(value: T | null, page: number | null = null, source: DocSource = "factsheet"): Sourced<T> => ({ value, page, quote: null, source });

const REAL = path.join(process.cwd(), "data", "funds", "real");
const example = parseCsv(fs.readFileSync(path.join(REAL, "funds.example.csv"), "utf8"));
const realRows = parseCsv(fs.readFileSync(path.join(REAL, "funds.csv"), "utf8"));

describe("NAV date and age", () => {
  it("uses the Bangkok day", () => {
    expect(bangkokToday(new Date("2026-12-07T16:59:00Z"))).toBe("2026-12-07");
    expect(bangkokToday(new Date("2026-12-07T17:00:00Z"))).toBe("2026-12-08");
  });

  it("is possibly out of date only when older than 7 days", () => {
    expect(NAV_STALE_DAYS).toBe(7);
    expect(navAgeDays("2026-11-30", "2026-12-07")).toBe(7);
    expect(navView(s(10.5), s("2026-11-30"), "2026-12-07")).toEqual({ kind: "value", nav: 10.5, navDate: "2026-11-30", stale: false });
    expect(navView(s(10.5), s("2026-11-29"), "2026-12-07")).toMatchObject({ stale: true });
    expect(navView(s(10.5), s("2026-12-07"), "2026-12-07")).toMatchObject({ stale: false });
    expect(navView(s(10.5), s("2026-12-09"), "2026-12-07")).toMatchObject({ stale: false });
  });

  it("never shows a NAV as current without its date, and shows nothing for an empty NAV", () => {
    expect(navView(s(10.5), s<string>(null), "2026-12-07")).toEqual({ kind: "value", nav: 10.5, navDate: null, stale: true });
    expect(navView(s<number>(null), s("2026-12-07"), "2026-12-07")).toEqual({ kind: "none" });
  });

  it("writes the NAV as the sheet gives it", () => {
    expect(navText(10.5432)).toBe("10.5432 บาท");
    expect(navText(12)).toBe("12.00 บาท");
  });
});

describe("funds.csv: nav, navDate, policy, benchmarkName", () => {
  it("funds.example.csv has every column, in the order of funds.csv, and one made-up row", () => {
    expect(Object.keys(example[0])).toEqual([...ALL_COLUMNS]);
    expect(Object.keys(realRows[0])).toEqual([...ALL_COLUMNS]);
    expect(example).toHaveLength(1);
    expect(example[0].fundCode).toMatch(/^EXAMPLE-/);
  });

  it("refuses to import the example row", () => {
    expect(() => rowToFund(example[0])).toThrow(/ห้ามนำเข้า/);
  });

  it("imports the new columns with their pages; empty cells stay empty", () => {
    const f = rowToFund({ ...example[0], fundCode: "TEST-NAV" });
    expect(f.nav).toMatchObject({ value: 10.5432, page: null });
    expect(f.navDate.value).toBe("2026-11-28");
    expect(f.policy).toMatchObject({ value: example[0].policy, page: 1 });
    expect(f.benchmarkName).toMatchObject({ value: example[0].benchmarkName, page: 1 });

    const empty = rowToFund({ ...example[0], fundCode: "TEST-EMPTY", nav: "", navDate: "", policy: "", policy_page: "", benchmarkName: "", benchmarkName_page: "" });
    for (const k of ["nav", "navDate", "policy", "benchmarkName"] as const) expect(empty[k], k).toEqual({ value: null, page: null, quote: null, source: "factsheet" });
  });

  it("still reads an older sheet without the new columns", () => {
    const row: Record<string, string> = { ...example[0], fundCode: "TEST-OLD" };
    const { nav, navDate, policy, policy_page, benchmarkName, benchmarkName_page, ...old } = row;
    void [nav, navDate, policy, policy_page, benchmarkName, benchmarkName_page];
    const f = rowToFund(old);
    expect(f.nav.value).toBeNull();
    expect(f.policy.value).toBeNull();
  });

  it("rejects a NAV that is not a number and a date that is not YYYY-MM-DD", () => {
    expect(() => rowToFund({ ...example[0], fundCode: "T", nav: "10,5" })).toThrow(/nav is not a number/);
    expect(() => rowToFund({ ...example[0], fundCode: "T", navDate: "28/11/2569" })).toThrow(/navDate must be YYYY-MM-DD/);
    expect(() => rowToFund({ ...example[0], fundCode: "T", nav: "0" })).toThrow();
  });

  it("files written before these fields still pass the schema, as not in the documents", () => {
    const old = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "verified", "KFUS-A.json"), "utf8")) as Record<string, unknown>;
    delete old.nav;
    delete old.policy;
    const f = FundSchema.parse(old);
    expect(f.nav.value).toBeNull();
    expect(f.policy.value).toBeNull();
  });

  it("reaches the comparison table", () => {
    const f = rowToFund({ ...example[0], fundCode: "TEST-CMP" });
    const c = toCompareFund(f);
    expect(c.overview.nav.value).toBe(10.5432);
    expect(c.overview.navDate.value).toBe("2026-11-28");
    expect(c.overview.policy.value).toBe(f.policy.value);
    expect(c.overview.benchmarkName.value).toBe(f.benchmarkName.value);
  });

  it("the example row never reaches the site", () => {
    expect(getVerifiedFunds().some((f) => /^EXAMPLE-/i.test(f.code))).toBe(false);
  });
});
