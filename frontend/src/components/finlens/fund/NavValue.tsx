"use client";

import { useEffect, useState } from "react";

import { thaiDate } from "@/lib/dataStatus";
import { NOT_IN_DOCS } from "@/lib/disclaimer";
import { bangkokToday, NAV_STALE_DAYS, NAV_STALE_LABEL, navText, navView } from "@/lib/nav";
import type { Sourced } from "@/lib/schema";

/**
 * A fund's NAV, always with its date. The age check runs in the browser: fund pages are built
 * ahead of time, so "today" must be the reader's day, not the build's.
 */
export function NavValue({ nav, navDate, size = "md" }: { nav: Sourced<number>; navDate: Sourced<string>; size?: "md" | "lg" }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(bangkokToday()), []);

  const v = navView(nav, navDate, today ?? "0000-01-01");
  if (v.kind === "none") return <span className="text-[13.5px] text-ink-faint">{NOT_IN_DOCS}</span>;
  // before the browser knows today, only a NAV without a date is known to be possibly out of date
  const stale = today === null ? v.navDate === null : v.stale;

  return (
    <span className="flex flex-col items-start gap-1">
      <b className={size === "lg" ? "font-heading text-[20px] leading-none text-ink md:text-[26px]" : "text-ink"}>{navText(v.nav)}</b>
      <span className="text-[12.5px] text-ink-muted">{v.navDate ? `ณ ${thaiDate(v.navDate)}` : `วันที่ของ NAV: ${NOT_IN_DOCS}`}</span>
      {stale && (
        <span
          className="rounded-full bg-gold-soft px-2 py-0.5 text-[11.5px] font-bold text-gold-ink"
          title={v.navDate ? `NAV นี้เก่ากว่า ${NAV_STALE_DAYS} วัน` : "ไม่ทราบวันที่ของ NAV"}
        >
          {NAV_STALE_LABEL}
        </span>
      )}
    </span>
  );
}
