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

describe("home page Trinity card matches /partners", () => {
  const card = landing.slice(landing.indexOf("function ProfessionalCard"), landing.indexOf("export function PricingTable"));

  it("keeps the card, shows the partners page's status instead of 'Anchor Partner', and leads to /partners, not Trinity's site", async () => {
    const { PARTNER_PENDING, PARTNERS, canConnect } = await import("./partners");
    expect(canConnect(PARTNERS.find((p) => p.id === "trinity")!)).toBe(false);
    expect(card).toContain("TRINITY SECURITIES");
    expect(card).toContain("{PARTNER_PENDING}");
    expect(PARTNER_PENDING).toBe("รอพาร์ตเนอร์ยืนยัน");
    expect(card).not.toContain("Anchor Partner");
    expect(card).toContain('href="/partners"');
    expect(card).not.toMatch(/href=\{TRINITY_URL\}|trinitythai\.com/);
  });
});

describe("the referral card on fund pages waits for Compliance", () => {
  it("is off unless FINLENS_FUND_REFERRAL is exactly 'on'", async () => {
    const { fundReferralEnabled } = await import("./flags");
    expect(fundReferralEnabled({})).toBe(false);
    for (const v of ["", "1", "true", "ON", "off"]) expect(fundReferralEnabled({ FINLENS_FUND_REFERRAL: v }), v).toBe(false);
    expect(fundReferralEnabled({ FINLENS_FUND_REFERRAL: "on" })).toBe(true);
  });

  it("the fund page shows the card only behind the flag; the card's code stays, with the TODO", () => {
    const page = src("app", "(site)", "funds", "[code]", "page.tsx");
    expect(page).toMatch(/fundReferralEnabled\(\) && <FundReferralCard /);
    expect(page.match(/<FundReferralCard /g)).toHaveLength(1);
    expect(src("components", "finlens", "FundReferralCard.tsx")).toContain("export function FundReferralCard");
    expect(src("lib", "flags.ts")).toMatch(/TODO: .*Compliance/);
  });

  it("Trust Center, Partner Disclosure, says the card is off until Compliance checks referral fees", async () => {
    const { TRUST_SECTIONS } = await import("./trust");
    const s = TRUST_SECTIONS.find((x) => x.id === "partner-disclosure")!;
    const text = [...s.points, ...(s.pending ?? [])].join(" ");
    expect(text).toContain("ค่าแนะนำการลงทุน");
    expect(text).toContain("สมัครเพื่อลงทุน");
    expect(text).toContain("ปิดการ์ด");
  });
});
