import { describe, expect, it } from "vitest";

import { pickInitialCodes, toCompareFund } from "./compare";
import { assetHref, assetId, fundLinks, resolveAsset, stockLinks } from "./fundLinks";
import { getFund, getVerifiedFunds } from "./funds";

const all = getVerifiedFunds();

describe("fund links (Fund ID across pages)", () => {
  it("every fund page link opens that fund", () => {
    for (const f of all) {
      const code = decodeURIComponent(fundLinks.page(f.code).replace("/funds/", ""));
      expect(getFund(code)?.code).toBe(f.code);
    }
  });

  it("keeps codes with brackets intact through compare and calculator links", () => {
    const codes = ["K-US500X-A(A)", "KFUS-A"];
    for (const href of [fundLinks.compare(codes), fundLinks.calculator(codes)]) {
      const param = new URL(href, "https://x.test").searchParams.get("funds");
      expect(pickInitialCodes(all.map(toCompareFund), param ?? undefined)).toEqual(codes);
    }
  });

  it("hands one fund to chat, Fee X-Ray and news", () => {
    for (const href of [fundLinks.ask(["K-US500X-A(A)"]), fundLinks.feeXRay("K-US500X-A(A)"), fundLinks.news("K-US500X-A(A)")]) {
      expect(new URL(href, "https://x.test").searchParams.get("fund")).toBe("K-US500X-A(A)");
    }
    expect(fundLinks.page("KFUS-A", "sources")).toBe("/funds/KFUS-A#sources");
  });
});

describe("Asset ID (funds and stocks)", () => {
  const funds = ["KFUS-A", "K-US500X-A(A)"];
  const stocks = ["PTT", "AOT"];

  it("resolves a fund code, a stock symbol or an Asset ID, any case", () => {
    expect(resolveAsset("kfus-a", funds, stocks)).toEqual({ kind: "fund", id: "KFUS-A" });
    expect(resolveAsset("ptt", funds, stocks)).toEqual({ kind: "stock", id: "PTT" });
    expect(resolveAsset("fund:K-US500X-A(A)", funds, stocks)).toEqual({ kind: "fund", id: "K-US500X-A(A)" });
    expect(resolveAsset("stock:AOT", funds, stocks)).toEqual({ kind: "stock", id: "AOT" });
  });

  it("gives no asset for anything unknown, never a guess", () => {
    expect(resolveAsset("XYZ", funds, stocks)).toBeNull();
    expect(resolveAsset("stock:KFUS-A", funds, stocks)).toBeNull();
    expect(resolveAsset("bond:PTT", funds, stocks)).toBeNull();
  });

  it("an Asset ID round-trips and links the asset's page", () => {
    for (const a of [resolveAsset("PTT", funds, stocks)!, resolveAsset("K-US500X-A(A)", funds, stocks)!]) {
      expect(resolveAsset(assetId(a), funds, stocks)).toEqual(a);
    }
    expect(assetHref({ kind: "stock", id: "PTT" })).toBe("/stocks/PTT");
    expect(assetHref({ kind: "fund", id: "KFUS-A" })).toBe("/funds/KFUS-A");
    expect(stockLinks.page("ptt", "evidence")).toBe("/stocks/PTT#evidence");
  });
});
