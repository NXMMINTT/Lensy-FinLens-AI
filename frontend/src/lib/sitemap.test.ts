import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { MORE_LINKS } from "./siteLinks";
import { ALL_PAGES, pageFor, SITEMAP, STATUS_LABEL, statusOf } from "./sitemap";

const APP = path.join(process.cwd(), "src", "app", "(site)");
const pageFile = (href: string) => path.join(APP, ...href.split("/").filter(Boolean), "page.tsx");

describe("sitemap", () => {
  it("every page in the sitemap is a real page", () => {
    for (const p of ALL_PAGES) expect(fs.existsSync(pageFile(p.href)), p.href).toBe(true);
  });

  it("lists each page once, in one of the brief's groups", () => {
    const hrefs = ALL_PAGES.map((p) => p.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(SITEMAP.map((g) => g.title)).toEqual(["ข้อมูลและการลงทุน", "Intelligence", "Learning & Community", "Business & Membership", "Legal & Navigation"]);
  });

  it("every page of the site has a status, shown as Working Feature / Prototype / Roadmap", () => {
    const dirs = fs.readdirSync(APP, { recursive: true }).map(String).filter((f) => f.endsWith("page.tsx") && !f.includes("[...missing]"));
    for (const f of dirs) {
      const href = "/" + path.dirname(f).split(path.sep).join("/");
      if (href === "/.") continue; // the homepage
      expect(statusOf(href.replace(/\[[^\]]+\]/g, "x")), href).toBeDefined();
    }
    expect(Object.values(STATUS_LABEL).map((l) => l.en)).toEqual(["Working Feature", "Prototype", "Roadmap"]);
  });

  it("matches a fund code to the fund page", () => {
    expect(pageFor("/funds/KFUS-A")?.href).toBe("/funds/[code]");
    expect(pageFor("/funds")?.href).toBe("/funds");
    expect(pageFor("/compare?funds=A,B")?.href).toBe("/compare");
  });

  it("the older phone menu links stay reachable through the sitemap", () => {
    for (const l of MORE_LINKS) expect(pageFor(l.href), l.href).toBeDefined();
  });
});
