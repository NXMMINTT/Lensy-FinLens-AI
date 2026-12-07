"use client";

import Link from "next/link";
import { useState } from "react";

import { MEMBER_PLANS, memberPriceText, PLANS, priceText, PROPOSAL_LABEL, RIGHTS, RIGHTS_PENDING, type Billing, type MemberPlanId, type RightCell } from "@/lib/plans";

const GOLD: MemberPlanId[] = ["professional", "enterprise"];

function Cell({ v }: { v: RightCell }) {
  if (v === true) return <span aria-label="มี" className="font-bold text-brand">✓</span>;
  if (v === false) return <span aria-label="ไม่มี" className="text-ink-faint">—</span>;
  if (v === null) return <span className="text-[12.5px] text-ink-muted">รอยืนยัน</span>;
  return <span className="text-[13px] text-ink-body">{v}</span>;
}

/**
 * Brief V2 §6: Free / Premium / Professional / Enterprise with a monthly / yearly switch, the rights
 * side by side, and Trinity Indicators priced apart. Proposal prices only: nothing can be bought.
 */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const trinity = PLANS.find((p) => p.id === "indicator")!;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3">
        <span className="rounded-full bg-gold-soft px-3 py-1 text-[14px] font-bold text-gold-ink">{PROPOSAL_LABEL}</span>
        <div role="radiogroup" aria-label="รอบการชำระ" className="flex rounded-full border border-line bg-surface p-1">
          {(["monthly", "yearly"] as const).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={billing === b}
              onClick={() => setBilling(b)}
              className={`min-h-[44px] rounded-full px-5 text-[15px] font-bold ${billing === b ? "bg-brand text-white" : "text-ink-muted hover:text-ink"}`}
            >
              {b === "monthly" ? "รายเดือน" : "รายปี"}
            </button>
          ))}
        </div>
        {billing === "yearly" && <p className="m-0 text-[13.5px] text-ink-muted">ราคารายปีของแพ็กเกจที่เสียเงินยังไม่ได้กำหนด จึงแสดงว่ารอยืนยัน</p>}
      </div>

      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBER_PLANS.map((p) => {
          const gold = GOLD.includes(p.id);
          const price = memberPriceText(p, billing);
          return (
            <li key={p.id} className={`flex flex-col gap-3 rounded-2xl border bg-surface p-5 ${gold ? "border-gold" : "border-line"}`}>
              <b className={`text-[22px] ${gold ? "text-gold-dark" : "text-ink"}`}>{p.name}</b>
              <span className="text-[13.5px] text-ink-muted">{p.forWho}</span>
              <span className={`font-heading text-[26px] font-bold leading-tight ${price === "ฟรี" ? "text-brand" : "text-ink"}`}>{price}</span>
              {p.features ? (
                <ul className="m-0 flex flex-col gap-1 pl-5 text-[14px] text-ink-body">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 rounded-xl bg-line-subtle px-3 py-2 text-[14px] text-ink-muted">{RIGHTS_PENDING}</p>
              )}
              <Link
                href={p.id === "free" ? "/funds" : `/signup?plan=${p.id}`}
                className={`mt-auto inline-flex min-h-[44px] items-center justify-center rounded-full px-5 font-bold no-underline ${
                  p.id === "free" ? "bg-brand text-white hover:bg-brand-dark" : "border-2 border-line text-ink-body hover:border-brand"
                }`}
              >
                {p.id === "free" ? "เริ่มใช้งาน" : "ดูขั้นตอนสมัคร (สาธิต)"}
              </Link>
              {p.id !== "free" && <span className="text-center text-[12.5px] text-ink-muted">ยังไม่เปิดขาย</span>}
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="rights-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 md:p-6">
        <h2 id="rights-title" className="m-0 text-[20px] font-bold">
          เปรียบเทียบสิทธิ
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b-2 border-brand/25">
                <th className="p-2.5 font-semibold text-ink-muted">สิทธิ</th>
                {MEMBER_PLANS.map((p) => (
                  <th key={p.id} className={`p-2.5 text-center font-bold ${GOLD.includes(p.id) ? "text-gold-dark" : "text-ink"}`}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RIGHTS.map((r) => (
                <tr key={r.label} className="border-b border-line-subtle last:border-0">
                  <th scope="row" className="p-2.5 font-normal text-ink-body">
                    {r.label}
                  </th>
                  {MEMBER_PLANS.map((p) => (
                    <td key={p.id} className="p-2.5 text-center">
                      <Cell v={r.cells[p.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 text-[13px] text-ink-muted">&quot;รอยืนยัน&quot; = ทีมยังไม่ได้กำหนดสิทธินี้ของแพ็กเกจนั้น ไม่ได้แปลว่าไม่มี</p>
      </section>

      <section aria-labelledby="trinity-title" className="flex flex-col gap-2 rounded-2xl border border-gold/40 bg-surface p-5 md:p-6">
        <h2 id="trinity-title" className="m-0 text-[20px] font-bold">
          {trinity.name} <span className="text-[14px] font-semibold text-ink-muted">แยกจากราคาสมาชิก FinLens</span>
        </h2>
        <span className="font-heading text-[22px] font-bold text-ink-muted">{priceText(trinity, billing)}</span>
        <p className="m-0 text-[14.5px] text-ink-body">รอ Trinity ยืนยันราคาและสิทธิจำหน่าย ·{" "}
          <Link href="/indicators" className="font-semibold text-brand">
            ดู Indicator Store
          </Link>
        </p>
      </section>
    </div>
  );
}
