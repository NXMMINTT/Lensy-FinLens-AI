/**
 * Checklist 42: every fixed internal link in the code lands on a real page (or a file or API route
 * that exists), and the legal wording is where the brief asks for it.
 */
import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { DISCLAIMER, RISK_NOTE } from "./disclaimer";
import { COMPLIANCE_DRAFT } from "./legal";
import { pageFor } from "./sitemap";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const files = (fs.readdirSync(SRC, { recursive: true }) as string[]).map(String).filter((f) => /\.(tsx?)$/.test(f) && !/\.test\./.test(f));
const read = (f: string) => fs.readFileSync(path.join(SRC, f), "utf8");

/** "/funds" from href="/funds", href: "/funds#x", href={`/news?fund=`}; template parts are cut at "${". */
function internalLinks(text: string): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(/href(?:=|:\s*)\{?\s*["'`](\/[^"'`\s]*)["'`]?/g)) {
    const raw = m[1].split("${")[0];
    out.push(raw.split(/[?#]/)[0].replace(/\/$/, "") || "/");
  }
  return out;
}

function exists(p: string): boolean {
  if (p === "/") return true;
  if (pageFor(p)) return true;
  // a route with its last part still to come from code, e.g. "/funds/" + code
  if (pageFor(`${p}x`) && p.endsWith("/")) return true;
  if (p.startsWith("/api/")) return fs.existsSync(path.join(SRC, "app", ...p.split("/").filter(Boolean), "route.ts"));
  return fs.existsSync(path.join(ROOT, "public", ...p.split("/").filter(Boolean)));
}

describe("links and legal wording", () => {
  it("every fixed internal link lands on a page, an API route or a public file", () => {
    const broken: string[] = [];
    let seen = 0;
    // the check itself works: a page that does not exist is caught
    expect(exists("/no-such-page")).toBe(false);
    for (const f of files) {
      for (const l of internalLinks(read(f))) {
        seen++;
        const ok = exists(l) || exists(`${l}/`);
        if (!ok) broken.push(`${f}: ${l}`);
      }
    }
    expect(seen).toBeGreaterThan(100);
    expect(broken).toEqual([]);
  });

  it("every app page carries the disclaimer, the risk note and a link to the rules", () => {
    const shell = read(path.join("components", "finlens", "app", "AppShell.tsx"));
    expect(shell).toContain("{DISCLAIMER}");
    expect(shell).toContain("{RISK_NOTE}");
    expect(shell).toContain('href="/privacy#risk"');
    expect(shell).toContain('href="/trust"');
    expect(DISCLAIMER).toBe("ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน");
    expect(RISK_NOTE).toContain("การลงทุนมีความเสี่ยง");
  });

  it("every piece of draft legal wording on the site shows the compliance label", () => {
    expect(COMPLIANCE_DRAFT).toBe("ร่าง — รอฝ่าย Compliance ตรวจ");
    const drafts = [
      path.join("app", "(site)", "trust", "page.tsx"),
      path.join("app", "(site)", "trust", "[section]", "page.tsx"),
      path.join("components", "finlens", "pricing", "SignupDemo.tsx"),
      path.join("components", "finlens", "app", "DisclosureBox.tsx"),
    ];
    for (const f of drafts) expect(read(f), f).toContain("{COMPLIANCE_DRAFT}");
    // pages that show community rules show the label next to them
    for (const f of files.filter((x) => read(x).includes("COMMUNITY_RULES.map"))) expect(read(f), f).toContain("COMPLIANCE_DRAFT");
  });
});
