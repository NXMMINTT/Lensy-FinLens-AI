/**
 * User journeys of brief V2 (checklist 39): each step's page links on to the next, and every place a
 * journey goes is a real page with a status. Read from the page sources, so it runs without a server.
 */
import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { fundLinks, stockLinks } from "./fundLinks";
import { SIGNUP_CONSENTS } from "./payments";
import { pageFor } from "./sitemap";
import { TRUST_SECTIONS, trustHref } from "./trust";

const src = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "src", ...p), "utf8");
const site = (...p: string[]) => src("app", "(site)", ...p, "page.tsx");
const comp = (...p: string[]) => src("components", "finlens", ...p);

type Step = { at: string; source: string; linksTo: RegExp; next: string };

function walk(steps: Step[]) {
  for (const s of steps) {
    // the home page is the landing page, the one page with no status
    if (s.at !== "/") expect(pageFor(s.at), `${s.at} is a page`).toBeDefined();
    expect(s.source, `${s.at} links to ${s.next}`).toMatch(s.linksTo);
    expect(pageFor(s.next), `${s.next} is a page`).toBeDefined();
  }
}

describe("user journeys", () => {
  it("a new investor: home → today's tools → one fund → compare or ask Lensy → calculator", () => {
    walk([
      { at: "/", source: comp("home", "TodaySection.tsx"), linksTo: /href: "\/explain"/, next: "/explain" },
      { at: "/explain", source: comp("app", "FundBrowser.tsx"), linksTo: /`\/funds\/\$\{encodeURIComponent\(f\.code\)\}`/, next: fundLinks.page("KFUS-A") },
      { at: "/funds/KFUS-A", source: site("funds", "[code]"), linksTo: /fundLinks\.compare\(/, next: fundLinks.compare(["KFUS-A"]) },
      { at: "/funds/KFUS-A", source: site("funds", "[code]"), linksTo: /fundLinks\.ask\(/, next: fundLinks.ask(["KFUS-A"]) },
      { at: "/compare", source: comp("compare", "CompareTool.tsx"), linksTo: /`\/calculator\?funds=/, next: "/calculator" },
    ]);
  });

  it("a member: pricing → signup demo → terms and privacy → checkout demo → billing terms", () => {
    walk([
      { at: "/pricing", source: comp("pricing", "PricingPlans.tsx"), linksTo: /`\/signup\?plan=\$\{p\.id\}`/, next: "/signup?plan=premium" },
      { at: "/signup", source: comp("pricing", "SignupDemo.tsx"), linksTo: /`\/checkout\?plan=\$\{plan\}&billing=\$\{billing\}`/, next: "/checkout?plan=premium&billing=monthly" },
      { at: "/checkout", source: site("checkout"), linksTo: /href="\/trust\/billing"/, next: "/trust/billing" },
      { at: "/checkout", source: site("checkout"), linksTo: /href="\/pricing"/, next: "/pricing" },
    ]);
    for (const c of SIGNUP_CONSENTS) expect(pageFor(c.href), c.href).toBeDefined();
  });

  it("someone looking at a stock: market list → the stock → where its data comes from", () => {
    walk([
      { at: "/stocks", source: site("stocks"), linksTo: /stockLinks\.page\(s\.symbol\)/, next: stockLinks.page("PTT") },
      { at: "/stocks/PTT", source: site("stocks", "[symbol]"), linksTo: /href="\/trust\/data-licensing"/, next: "/trust/data-licensing" },
    ]);
  });

  it("anyone checking the rules: footer → Trust Center → a section → the full privacy notice", () => {
    walk([
      { at: "/", source: comp("LandingSections.tsx"), linksTo: /href="\/trust"/, next: "/trust" },
      { at: "/trust", source: site("trust"), linksTo: /trustHref\(s\.id\)/, next: trustHref(TRUST_SECTIONS[0].id) },
      { at: "/trust/privacy", source: src("lib", "trust.ts"), linksTo: /href: "\/privacy"/, next: "/privacy" },
    ]);
  });

  it("a member's account: sign in with LINE → account → plans", () => {
    walk([
      { at: "/account", source: site("account"), linksTo: /\/login\?next=\/account/, next: "/login" },
      { at: "/account", source: site("account"), linksTo: /href="\/pricing"/, next: "/pricing" },
    ]);
  });
});
