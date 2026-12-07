import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { AI_DISCLOSURE, indicatorDisclosure, PARTNER_DISCLOSURE } from "./disclosures";
import { INDICATORS, PENDING } from "./indicators";
import { trustSection } from "./trust";

const page = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "src", "app", "(site)", ...p, "page.tsx"), "utf8");

describe("per-feature disclosures", () => {
  it("each links a real Trust Center section", () => {
    for (const d of [AI_DISCLOSURE, PARTNER_DISCLOSURE, ...INDICATORS.map(indicatorDisclosure)]) expect(trustSection(d.trustId), d.title).toBeDefined();
  });

  it("the AI box says AI is used, can be wrong, and gives no buy or sell advice", () => {
    const text = AI_DISCLOSURE.points.join(" ");
    expect(text).toContain("AI");
    expect(text).toContain("อาจอธิบายผิด");
    expect(text).toContain("ไม่แนะนำให้ซื้อหรือขาย");
  });

  it("an indicator shows how to use it, limits, test results and risk, unconfirmed until Trinity confirms", () => {
    for (const i of INDICATORS) {
      const text = indicatorDisclosure(i).points.join(" ");
      for (const w of ["วิธีใช้", "ข้อจำกัด", "ผลทดสอบ", "ความเสี่ยง"]) expect(text).toContain(w);
      if (i.backtest === null) expect(text).toContain(PENDING);
    }
  });

  it("each box is on its page, before the feature", () => {
    const chat = page("chat");
    expect(chat.indexOf("<DisclosureBox d={AI_DISCLOSURE}")).toBeGreaterThan(-1);
    expect(chat.indexOf("<DisclosureBox")).toBeLessThan(chat.indexOf("<ChatClient"));
    const ind = page("indicators", "[id]");
    expect(ind.indexOf("<DisclosureBox")).toBeGreaterThan(-1);
    expect(ind.indexOf("<DisclosureBox")).toBeLessThan(ind.indexOf("ทดลองใช้"));
    const partners = page("partners");
    expect(partners.indexOf("<DisclosureBox d={PARTNER_DISCLOSURE}")).toBeGreaterThan(-1);
    expect(partners.indexOf("<DisclosureBox")).toBeLessThan(partners.indexOf("{PARTNERS.map"));
  });
});
