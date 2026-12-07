/**
 * Every page that takes a fund takes it by its code (the Fund ID), so one fund can be followed from
 * page to page without typing its name again. One place builds those links. Browser-safe.
 */
const enc = encodeURIComponent;
const list = (codes: string[]) => enc(codes.join(","));

export const fundLinks = {
  page: (code: string, tab?: "overview" | "fees" | "risks" | "news" | "sources") => `/funds/${enc(code)}${tab ? `#${tab}` : ""}`,
  ask: (codes: string[]) => `/chat?fund=${list(codes)}`,
  compare: (codes: string[]) => `/compare?funds=${list(codes)}`,
  calculator: (codes: string[]) => `/calculator?funds=${list(codes)}`,
  feeXRay: (code: string) => `/calculator?cat=xray&fund=${enc(code)}`,
  news: (code: string) => `/news?fund=${enc(code)}`,
};

/** A stock is followed by its symbol (the Asset ID of a stock), the same way a fund is by its code. */
export const stockLinks = {
  page: (symbol: string, tab?: "overview" | "news" | "indicator" | "evidence") => `/stocks/${enc(symbol.toUpperCase())}${tab ? `#${tab}` : ""}`,
};

/**
 * One ID for every asset the site knows: "fund:KFUS-A" or "stock:PTT". News, the watchlist and
 * Lensy can name an asset by this ID and every page resolves it the same way.
 */
export type AssetRef = { kind: "fund"; id: string } | { kind: "stock"; id: string };

export const assetId = (a: AssetRef) => `${a.kind}:${a.id}`;

/**
 * What a subject (a fund code, a stock symbol, or an Asset ID) points to, given the codes the site has.
 * Fund codes win over stock symbols when both match; an unknown subject gives null (no link, no guess).
 */
export function resolveAsset(subject: string, fundCodes: string[], stockSymbols: string[]): AssetRef | null {
  const cut = subject.indexOf(":");
  const prefix = cut === -1 ? "" : subject.slice(0, cut);
  const rest = cut === -1 ? subject : subject.slice(cut + 1);
  const s = rest.trim().toUpperCase();
  const fund = fundCodes.find((c) => c.toUpperCase() === s);
  const stock = stockSymbols.find((c) => c.toUpperCase() === s);
  if (prefix === "fund") return fund ? { kind: "fund", id: fund } : null;
  if (prefix === "stock") return stock ? { kind: "stock", id: stock } : null;
  if (prefix) return null;
  if (fund) return { kind: "fund", id: fund };
  if (stock) return { kind: "stock", id: stock };
  return null;
}

/** The page of an asset. */
export const assetHref = (a: AssetRef) => (a.kind === "fund" ? fundLinks.page(a.id) : stockLinks.page(a.id));
