/**
 * Watchlist (brief: ติดตามการลงทุน). Kept in this browser only (localStorage): no account, no
 * server copy, no personal data. Each followed fund keeps what it looked like when last seen, so the
 * watchlist page can say what changed in FinLens's own data since then. Browser-safe.
 *
 * TODO: move the watchlist to the backend, keyed by the hashed LINE id (lib/session.ts), so LINE and
 * the website read the same list. Needs a database, PDPA consent and an updated /privacy page first.
 */
export const WATCHLIST_KEY = "finlens:watchlist";
export const WATCHLIST_MAX = 30;

/** What a fund looked like when the person last looked: data date, total yearly cost, risk level. */
export type Seen = { asOf: string | null; cost: number | null; risk: number | null };
export type WatchItem = { code: string; addedAt: string; seen: Seen };

/** One followed fund as the watchlist page receives it from the server. */
export type WatchFund = Seen & { code: string; nameTh: string; type: string | null; estimate: boolean; isSample: boolean; statusLabel: string };

export type Change = { field: "asOf" | "cost" | "risk"; from: string; to: string };

export function parseWatchlist(raw: string | null): WatchItem[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as { v?: number; items?: unknown };
    if (data?.v !== 1 || !Array.isArray(data.items)) return [];
    return data.items
      .filter((x): x is WatchItem => typeof x === "object" && x !== null && typeof (x as WatchItem).code === "string" && typeof (x as WatchItem).seen === "object")
      .slice(0, WATCHLIST_MAX);
  } catch {
    return [];
  }
}

export function serializeWatchlist(items: WatchItem[]): string {
  return JSON.stringify({ v: 1, items: items.slice(0, WATCHLIST_MAX) });
}

const pctText = (r: number | null) => (r === null ? "ไม่พบในเอกสาร" : `${(r * 100).toFixed(2)}%`);

/** What changed in the fund's data since it was last seen. Only FinLens's own data: never news. */
export function changesSince(seen: Seen, now: Seen, date: (iso: string) => string): Change[] {
  const out: Change[] = [];
  if (seen.asOf !== now.asOf) out.push({ field: "asOf", from: seen.asOf ? date(seen.asOf) : "ไม่ระบุ", to: now.asOf ? date(now.asOf) : "ไม่ระบุ" });
  const same = (a: number | null, b: number | null) => (a === null ? b === null : b !== null && Math.abs(a - b) < 1e-9);
  if (!same(seen.cost, now.cost)) out.push({ field: "cost", from: pctText(seen.cost), to: pctText(now.cost) });
  if (seen.risk !== now.risk) out.push({ field: "risk", from: seen.risk === null ? "ไม่พบในเอกสาร" : `${seen.risk}/8`, to: now.risk === null ? "ไม่พบในเอกสาร" : `${now.risk}/8` });
  return out;
}
