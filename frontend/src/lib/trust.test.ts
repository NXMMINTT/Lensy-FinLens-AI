import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { SIGNUP_CONSENTS } from "./payments";
import { pageFor } from "./sitemap";
import { COMPLIANCE_DRAFT, TRUST_SECTIONS, trustHref } from "./trust";

const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p), "utf8");

describe("Trust Center", () => {
  it("has the ten sections of brief V2", () => {
    expect(TRUST_SECTIONS.map((s) => s.en)).toEqual([
      "Terms of Service",
      "Privacy Notice",
      "Cookie Policy",
      "Risk Disclosure",
      "AI Disclosure",
      "Data Licensing",
      "Billing & Refund",
      "Partner Disclosure",
      "Community Guidelines",
      "Professional Terms",
    ]);
  });

  it("labels every section as a draft waiting for compliance", () => {
    expect(COMPLIANCE_DRAFT).toBe("ร่าง — รอฝ่าย Compliance ตรวจ");
    const index = read("src", "app", "(site)", "trust", "page.tsx");
    const section = read("src", "app", "(site)", "trust", "[section]", "page.tsx");
    // the index puts the label on every card, the section page at the top of every section
    expect(index).toMatch(/TRUST_SECTIONS\.map[\s\S]*\{COMPLIANCE_DRAFT\}/);
    expect(section).toMatch(/<article[\s\S]*\{COMPLIANCE_DRAFT\}/);
  });

  it("Privacy links to the full /privacy page", () => {
    expect(TRUST_SECTIONS.find((s) => s.id === "privacy")?.links?.map((l) => l.href)).toContain("/privacy");
  });

  it("Data Licensing says the market data has no licensed source yet and SETSMART is not used", () => {
    const s = TRUST_SECTIONS.find((x) => x.id === "data-licensing")!;
    const text = [...s.points, ...(s.pending ?? [])].join(" ");
    expect(text).toContain("Settrade");
    expect(text).toContain("ไม่ใช้ข้อมูล SETSMART");
    expect(text).toContain("ตรวจเงื่อนไขการใช้ข้อมูลของ Settrade");
    expect(text).toContain("แหล่งข้อมูลตลาดที่มีสิทธิเผยแพร่");
  });

  it("Community says the rooms are on LINE OpenChat, warns about scams, and keeps member rooms and signals closed off", () => {
    const s = TRUST_SECTIONS.find((x) => x.id === "community")!;
    const text = [...s.points, ...(s.pending ?? [])].join(" ");
    for (const t of ["LINE OpenChat", "ระวังการหลอกลงทุน", "ไม่ใช่คำแนะนำการลงทุน", "เซิร์ฟเวอร์ตรวจสิทธิก่อนส่งลิงก์", "ผู้ดูแลต้องอนุมัติ", "Trinity Signal Room", "ไม่เท่ากับจำนวนคนที่เข้าห้องจริง"]) expect(text, t).toContain(t);
  });

  it("every link from and to the Trust Center lands on a real page", () => {
    const hrefs = [
      ...TRUST_SECTIONS.flatMap((s) => [trustHref(s.id), ...(s.links ?? []).map((l) => l.href)]),
      ...SIGNUP_CONSENTS.map((c) => c.href),
      "/trust/billing",
      "/trust/data-licensing",
    ];
    for (const h of hrefs) expect(pageFor(h), h).toBeDefined();
    const ids = TRUST_SECTIONS.map((s) => s.id);
    for (const h of hrefs.filter((x) => x.startsWith("/trust/"))) expect(ids, h).toContain(h.split("/")[2]);
  });

  it("the footer of every page links the Trust Center", () => {
    expect(read("src", "components", "finlens", "LandingSections.tsx")).toContain('href="/trust"');
    expect(read("src", "components", "finlens", "app", "AppShell.tsx")).toContain('href="/trust"');
  });
});
