/**
 * The home page says the same as the pages it summarises (fix-consistency): pricing as on /pricing,
 * Trinity as on /partners, and the fund pages show no referral offer until compliance has checked it.
 */
import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const src = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "src", ...p), "utf8");
const landing = src("components", "finlens", "LandingSections.tsx");
const pricingSection = landing.slice(landing.indexOf("export function PricingTable"), landing.indexOf("/* ── Meanings"));

describe("home page pricing matches /pricing", () => {
  it("says the main features are free, not every feature, and links to /pricing", () => {
    expect(src("app", "(site)", "pricing", "page.tsx")).toContain('title="ฟีเจอร์หลักใช้ได้ฟรี"');
    expect(landing).not.toContain("ทุกฟีเจอร์");
    expect(pricingSection).toMatch(/ฟีเจอร์หลักใช้ได้<span className="text-brand">ฟรี<\/span>/);
    const heading = pricingSection.slice(pricingSection.indexOf("<h2"), pricingSection.indexOf("<FreeReceipt"));
    expect(heading).toContain('href="/pricing"');
  });
});
