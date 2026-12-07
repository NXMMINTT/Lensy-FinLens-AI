/**
 * Real data and made-up data stay apart (brief checklist): the brief's mock-up values never reach the
 * site, sample funds are flagged and listed after the real ones, and new data lists start empty
 * instead of holding examples.
 */
import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { getVerifiedFunds } from "./funds";
import { INDICATORS } from "./indicators";
import { LIVE_SESSIONS } from "./live";
import { NEWS } from "./news";

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(p);
    return /\.(tsx?|json)$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [p] : [];
  });
}

describe("real data vs made-up data", () => {
  it("has none of the brief's mock-up funds or figures in the site's code", () => {
    const mock = /DEMO-(GLOBAL|INDEX|BOND)|฿12\.35|กองทุนหุ้นโลกสมมติ/;
    for (const file of sourceFiles(path.join(process.cwd(), "src"))) expect(fs.readFileSync(file, "utf8"), file).not.toMatch(mock);
  });

  it("flags sample funds and lists them after every real fund", () => {
    const funds = getVerifiedFunds();
    const firstSample = funds.findIndex((f) => f.meta.isSample);
    if (firstSample >= 0) expect(funds.slice(firstSample).every((f) => f.meta.isSample)).toBe(true);
    for (const f of funds.filter((x) => x.meta.isSample)) expect(f.code).toMatch(/^SAMPLE-/);
  });

  it("starts news and live lists empty and fills no unconfirmed partner detail", () => {
    expect(NEWS).toEqual([]);
    expect(LIVE_SESSIONS).toEqual([]);
    for (const i of INDICATORS) expect(i.priceMonthly ?? i.priceYearly ?? i.license).toBeNull();
  });
});
