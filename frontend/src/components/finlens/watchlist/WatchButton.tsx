"use client";

import type { Seen } from "@/lib/watchlist";

import { useWatchlist } from "./useWatchlist";

/** "ติดตามกองนี้" on the fund page: adds the fund to the watchlist in this browser. */
export function WatchButton({ code, seen }: { code: string; seen: Seen }) {
  const { items, ready, follow, unfollow, full } = useWatchlist();
  const on = items.some((i) => i.code === code);
  return (
    <button
      type="button"
      disabled={!ready || (!on && full)}
      aria-pressed={on}
      onClick={() => (on ? unfollow(code) : follow(code, seen))}
      title={!on && full ? "ติดตามได้สูงสุด 30 กอง" : "เก็บไว้ในเบราว์เซอร์นี้เท่านั้น"}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 font-bold disabled:opacity-50 ${
        on ? "border border-line border border-line text-ink" : "border border-line bg-surface text-ink-body hover:border-ink/40 hover:text-ink"
      }`}
    >
      {on ? "✓ กำลังติดตาม" : "☆ ติดตามกองนี้"}
    </button>
  );
}
