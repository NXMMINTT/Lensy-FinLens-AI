import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { MORE_LINKS } from "./siteLinks";
import { ALL_PAGES, isProfessionalPath, pageFor, SITEMAP, STATUS_LABEL, statusOf } from "./sitemap";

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

describe("Investor / Professional", () => {
  it("the Professional side is the Business & Membership group; the rest is the investor side", () => {
    expect(isProfessionalPath("/pro")).toBe(true);
    expect(isProfessionalPath("/pricing")).toBe(true);
    expect(isProfessionalPath("/funds")).toBe(false);
    expect(isProfessionalPath("/compare")).toBe(false);
    expect(isProfessionalPath("/project")).toBe(false);
  });
});

describe("loading, empty and error states", () => {
  it("every page has an error screen with a way out", () => {
    const err = fs.readFileSync(path.join(APP, "error.tsx"), "utf8");
    expect(err.startsWith('"use client"')).toBe(true);
    const states = fs.readFileSync(path.join(process.cwd(), "src", "components", "finlens", "app", "States.tsx"), "utf8");
    expect(states).toContain("ลองอีกครั้ง");
    expect(states).toContain('href="/menu"');
  });
});

describe("a missing page answers 404, not 200", () => {
  // every page.tsx under the site, by folder
  const all = (fs.readdirSync(APP, { recursive: true }) as string[]).map(String);
  const pages = all.filter((f) => path.basename(f) === "page.tsx");
  const loadings = all.filter((f) => path.basename(f) === "loading.tsx");
  const dirOf = (f: string) => path.dirname(f).split(path.sep).filter((x) => x !== ".");
  const notFoundPages = pages.filter((f) => /notFound\(\)/.test(fs.readFileSync(path.join(APP, f), "utf8")));

  it("no loading screen sits above a page that calls notFound() (it would send 200 before the 404)", () => {
    expect(notFoundPages.length).toBeGreaterThan(5);
    for (const l of loadings) {
      const ld = dirOf(l);
      for (const p of notFoundPages) {
        const pd = dirOf(p);
        expect(ld.every((seg, i) => pd[i] === seg), `${l} wraps ${p}`).toBe(false);
      }
    }
  });

  it("pages without such a page below them keep a loading screen", () => {
    expect(loadings.length).toBeGreaterThan(10);
    for (const l of loadings) expect(fs.readFileSync(path.join(APP, l), "utf8"), l).toContain("PageLoading");
    for (const d of ["chat", "compare", "calculator", "pro", "account", "pricing", "watchlist"]) expect(loadings, d).toContain(path.join(d, "loading.tsx"));
  });

  it("an unknown news id is a 404 with its own message", () => {
    expect(notFoundPages).toContain(path.join("news", "[id]", "page.tsx"));
    expect(fs.readFileSync(path.join(APP, "news", "[id]", "not-found.tsx"), "utf8")).toContain("ไม่พบข่าวนี้");
  });
});
