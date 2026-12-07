"use client";

import Link from "next/link";
import { useState } from "react";

import { PLANS, priceText, type Billing } from "@/lib/plans";

/** The packages with a monthly / yearly switch. Nothing can be bought here yet. */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <div className="flex flex-col gap-5">
      <div role="radiogroup" aria-label="รอบการชำระ" className="flex self-center rounded-full border border-line bg-surface p-1">
        {(["monthly", "yearly"] as const).map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={billing === b}
            onClick={() => setBilling(b)}
            className={`min-h-[42px] rounded-full px-5 text-[15px] font-bold ${billing === b ? "bg-brand text-white" : "text-ink-muted hover:text-ink"}`}
          >
            {b === "monthly" ? "รายเดือน" : "รายปี"}
          </button>
        ))}
      </div>
      <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
        {PLANS.map((p) => {
          const pro = p.id === "pro";
          const price = priceText(p, billing);
          return (
            <li key={p.id} className={`flex flex-col gap-3 rounded-[24px] border bg-surface p-5 ${pro ? "border-gold" : "border-line"}`}>
              <span className={`text-[13px] font-bold uppercase tracking-wider ${pro ? "text-gold" : "text-brand"}`}>{p.forWho}</span>
              <b className="text-[22px] text-ink">{p.name}</b>
              <span className={`font-heading text-[28px] font-bold leading-tight ${price === "ฟรี" ? "text-brand" : "text-ink-muted"}`}>{price}</span>
              <ul className="m-0 flex flex-col gap-1 pl-5 text-[14.5px] text-ink-body">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href={p.href}
                className={`mt-auto inline-flex min-h-[44px] items-center justify-center rounded-full px-5 font-bold no-underline ${
                  p.id === "free" ? "bg-brand text-white hover:bg-brand-dark" : "border-2 border-line text-ink-body hover:border-brand"
                }`}
              >
                {p.id === "free" ? "เริ่มใช้งาน" : "ดูรายละเอียด"}
              </Link>
              {p.id !== "free" && <span className="text-center text-[12.5px] text-ink-muted">ยังไม่เปิดสมัคร</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
