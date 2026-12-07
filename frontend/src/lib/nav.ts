/**
 * NAV display rules (client-safe, no fs):
 * - a NAV is never shown without its date; with no date it says the date is not in the documents;
 * - a NAV dated more than NAV_STALE_DAYS days before today (Bangkok time), or with no date at all,
 *   carries NAV_STALE_LABEL. The NAV comes from the team's sheet, not a live feed (README TODO).
 */
import type { Sourced } from "./schema";

export const NAV_STALE_DAYS = 7;
export const NAV_STALE_LABEL = "ข้อมูลอาจไม่เป็นปัจจุบัน";

const DAY_MS = 86_400_000;

/** Today's date in Bangkok as YYYY-MM-DD. */
export function bangkokToday(now: Date = new Date()): string {
  return new Date(now.getTime() + 7 * 3_600_000).toISOString().slice(0, 10);
}

/** Whole days from navDate to today (both YYYY-MM-DD); negative when navDate is in the future. */
export function navAgeDays(navDate: string, today: string): number {
  return Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${navDate}T00:00:00Z`)) / DAY_MS);
}

export type NavView =
  | { kind: "none" }
  | { kind: "value"; nav: number; navDate: string | null; stale: boolean };

/** What to show for a fund's NAV on `today` (YYYY-MM-DD, Bangkok). */
export function navView(nav: Sourced<number>, navDate: Sourced<string>, today: string): NavView {
  if (nav.value === null) return { kind: "none" };
  const date = navDate.value;
  return { kind: "value", nav: nav.value, navDate: date, stale: date === null || navAgeDays(date, today) > NAV_STALE_DAYS };
}

/** 12.3456 -> "12.3456 บาท" (as written: 2 to 4 decimals, never rounded below what the sheet gives). */
export function navText(nav: number): string {
  return `${nav.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 4 })} บาท`;
}
