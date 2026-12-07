import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PAYMENTS_ENABLED } from "./payments";

const ROOT = process.cwd();
const read = (...p: string[]) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const srcFiles = (fs.readdirSync(path.join(ROOT, "src"), { recursive: true }) as string[]).map(String).filter((f) => /\.(tsx?|jsx?)$/.test(f) && !/\.test\./.test(f));

describe("payments are off (no real payment until ready)", () => {
  it("is switched off", () => {
    expect(PAYMENTS_ENABLED).toBe(false);
  });

  it("has no payment provider in the dependencies", () => {
    const pkg = JSON.parse(read("package.json")) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
    const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).join(" ");
    expect(deps).not.toMatch(/stripe|omise|2c2p|paypal|braintree|adyen|square|gbprimepay|ksher/i);
  });

  it("has no card field and no payment API route anywhere in the site", () => {
    for (const f of srcFiles) {
      const src = read("src", f);
      expect(src, f).not.toMatch(/autoComplete="cc-|cardNumber|card-number|\bcvv\b|\bcvc\b/i);
    }
    const api = (fs.readdirSync(path.join(ROOT, "src", "app", "api"), { recursive: true }) as string[]).map(String);
    expect(api.filter((f) => /pay|checkout|billing|charge/i.test(f))).toEqual([]);
  });
});
