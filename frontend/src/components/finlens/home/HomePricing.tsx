"use client";

import Link from "next/link";
import { useState } from "react";

import { LineAddFriendButton } from "@/components/brand/LineAddFriendButton";
import { MEMBER_PLANS, PROPOSAL_LABEL, RIGHTS_PENDING, type Billing, type MemberPlanId } from "@/lib/plans";

/** The plan the row picks out, as on the pricing page. */
const FEATURED: MemberPlanId = "professional";

function Tick({ gold }: { gold: boolean }) {
  return (
    <span aria-hidden="true" className={`mt-[3px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${gold ? "border-gold/60 text-gold" : "border-cloud/30 text-ink"}`}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5 10 17.5 19 7" />
      </svg>
    </span>
  );
}

/**
 * Home page pricing (brief V2 §6): the four member plans as a row of cards with a monthly / yearly
 * switch, and Trinity Indicators priced apart in a strip below. Proposal prices only: only Free has a
 * way in (the LINE button); the paid plans lead to the full pricing page.
 */
export function HomePricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const yearly = billing === "yearly";

  return (
    <div className="flex w-full flex-col items-center gap-8">
      {/* sliding switch */}
      <div role="radiogroup" aria-label="รอบการชำระ" className="relative grid grid-cols-2 rounded-full border border-cloud/15 bg-cloud/[0.03] p-1">
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-cloud transition-transform duration-300 ease-out motion-reduce:transition-none ${yearly ? "translate-x-full" : ""}`}
        />
        {(["monthly", "yearly"] as const).map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={billing === b}
            onClick={() => setBilling(b)}
            className={`relative min-h-[44px] min-w-[112px] rounded-full px-6 text-[15px] font-bold transition-colors ${billing === b ? "text-obsidian" : "text-ink-muted hover:text-ink"}`}
          >
            {b === "monthly" ? "รายเดือน" : "รายปี"}
          </button>
        ))}
      </div>

      <ul className="m-0 grid w-full list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBER_PLANS.map((p) => {
          const featured = p.id === FEATURED;
          const free = p.id === "free";
          const v = yearly ? p.yearly : p.monthly;
          return (
            <li
              key={p.id}
              className={`relative flex flex-col gap-5 rounded-card border p-6 transition duration-base hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${
                featured
                  ? "border-gold/60 bg-gradient-to-b from-gold/[0.10] via-gold/[0.02] to-transparent"
                  : "panel border-cloud/10 hover:border-cloud/25"
              }`}
            >
              {featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-0.5 text-[12px] font-bold tracking-wide text-obsidian">สำหรับมืออาชีพ</span>
              )}

              <div className="flex flex-col gap-1">
                <h3 className={`m-0 font-logo text-[15px] font-extrabold uppercase tracking-[0.14em] ${featured ? "text-gold" : "text-ink"}`}>{p.name}</h3>
                <p className="m-0 min-h-[44px] text-[14px] leading-snug text-ink-muted">{p.forWho}</p>
              </div>

              <div className="flex flex-col gap-1">
                <span className="whitespace-nowrap font-logo text-[38px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                  {v === null ? "รอยืนยัน" : `฿${v.toLocaleString("th-TH")}`}
                  {p.from && <span className="text-[24px]">+</span>}
                </span>
                {v !== null && <span className="text-[14px] text-ink-muted">{free ? "ใช้ฟรี ไม่มีค่าสมัคร" : yearly ? "ต่อปี" : "ต่อเดือน"}</span>}
              </div>

              <span aria-hidden="true" className="h-px w-full bg-cloud/10" />

              {p.features ? (
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[14.5px] leading-snug text-ink-body">
                      <Tick gold={featured} />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 rounded-btn border border-dashed border-cloud/15 px-4 py-3 text-[14px] text-ink-muted">{RIGHTS_PENDING}</p>
              )}

              <div className="mt-auto flex flex-col items-stretch gap-2 pt-2">
                {free ? (
                  <LineAddFriendButton label="เริ่มใช้ฟรีใน LINE" className="w-full justify-between whitespace-nowrap" />
                ) : (
                  <>
                    <Link
                      href={`/pricing`}
                      className={`inline-flex min-h-[52px] items-center justify-center rounded-full border px-5 text-[15px] font-semibold no-underline transition ${
                        featured ? "border-gold/60 text-gold hover:bg-gold/10" : "border-cloud/25 text-ink hover:border-cloud/50 hover:bg-cloud/[0.04]"
                      }`}
                    >
                      ดูรายละเอียด
                    </Link>
                    <span className="text-center text-[12.5px] text-ink-muted">ยังไม่เปิดขาย</span>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* Trinity Indicators: priced by Trinity, apart from FinLens membership */}
      <div className="flex w-full flex-col gap-3 rounded-card border border-cloud/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[16px] font-bold text-ink">
            Trinity Indicator <span className="text-[13px] font-semibold text-ink-muted">· แยกจากราคาสมาชิก FinLens</span>
          </span>
          <span className="text-[14px] text-ink-muted">รอ Trinity ยืนยันราคาและสิทธิจำหน่าย</span>
        </div>
        <Link href="/indicators" className="shrink-0 text-[14px] font-semibold text-ink underline decoration-cloud/30 underline-offset-4 hover:decoration-cloud">
          ดู Indicator Store →
        </Link>
      </div>

      <p className="m-0 -mt-2 text-center text-[13px] text-ink-muted">{PROPOSAL_LABEL} · ราคาและสิทธิทั้งหมดเป็นข้อเสนอสำหรับการแข่งขัน ยังไม่เปิดรับชำระเงินจริง</p>
    </div>
  );
}
