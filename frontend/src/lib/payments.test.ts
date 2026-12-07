import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { BILLING_TERMS, SIGNUP_CONSENTS } from "./payments";

const ROOT = process.cwd();
const read = (...p: string[]) => fs.readFileSync(path.join(ROOT, ...p), "utf8");

describe("signup and checkout demos", () => {
  it("signup asks for no personal data and saves nothing", () => {
    const src = read("src", "components", "finlens", "pricing", "SignupDemo.tsx") + read("src", "app", "(site)", "signup", "page.tsx");
    expect(src).not.toMatch(/type="(email|tel|text)"|name="(name|email|phone)"|localStorage|fetch\(/);
  });

  it("keeps Terms, Privacy and Marketing as separate ticks; only marketing is optional", () => {
    expect(SIGNUP_CONSENTS.map((c) => [c.id, c.required])).toEqual([
      ["terms", true],
      ["privacy", true],
      ["marketing", false],
    ]);
  });

  it("checkout shows renewal, cancellation and refund before paying, unconfirmed until set", () => {
    expect(BILLING_TERMS.map((t) => t.key)).toEqual(["vat", "renewal", "cancel", "refund"]);
    expect(BILLING_TERMS.every((t) => t.value === null)).toBe(true);
  });
});
