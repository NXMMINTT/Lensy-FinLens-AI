import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { COMPLIANCE_DRAFT } from "@/lib/legal";
import { BILLING_TERMS, PAYMENTS_ENABLED, PAYMENTS_OFF } from "@/lib/payments";
import { MEMBER_PLANS, memberPriceText, PRICE_PENDING, PROPOSAL_LABEL, type Billing } from "@/lib/plans";

export const metadata: Metadata = {
  title: "สรุปยอด (สาธิต) | FinLens AI",
  description: "หน้าสาธิตก่อนชำระเงิน: ราคา รอบบิล การต่ออายุ การยกเลิก และการคืนเงิน ปิดการรับชำระเงินจริง",
};

type Props = { searchParams: Promise<{ plan?: string; billing?: string }> };

/**
 * Checkout (brief V2 §4–5, prototype). Before any payment the page shows the price, the billing
 * period, renewal, cancellation and refund (each "รอยืนยัน" until set). Payments are off, so the pay
 * button never does anything: there is no card form and no payment provider.
 */
export default async function CheckoutPage({ searchParams }: Props) {
  const q = await searchParams;
  const plan = MEMBER_PLANS.find((p) => p.id === q.plan && p.id !== "free") ?? MEMBER_PLANS.find((p) => p.id === "premium")!;
  const billing: Billing = q.billing === "yearly" ? "yearly" : "monthly";
  const price = memberPriceText(plan, billing);

  return (
    <AppShell>
      <PageHeader label="Checkout" title="สรุปยอด" mark="ก่อนชำระเงิน" text="ดูราคา รอบบิล การต่ออายุ การยกเลิก และการคืนเงินให้ครบก่อนตัดสินใจ หน้านี้เป็นหน้าสาธิต ยังไม่รับชำระเงินจริง" pose="coins" />

      <section aria-labelledby="sum-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="sum-title" className="m-0 flex flex-wrap items-center gap-2 text-[20px] font-bold">
          {plan.name}
          <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{PROPOSAL_LABEL}</span>
        </h2>
        <dl className="m-0 flex flex-col">
          <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
            <dt className="text-ink-body">ราคา ({billing === "monthly" ? "รายเดือน" : "รายปี"})</dt>
            <dd className="m-0 font-heading text-[22px] font-bold text-ink">{price}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
            <dt className="text-ink-body">รอบบิล</dt>
            <dd className="m-0 font-semibold text-ink">{billing === "monthly" ? "ทุกเดือน" : "ทุกปี"}</dd>
          </div>
          {BILLING_TERMS.map((t) => (
            <div key={t.key} className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5 last:border-0">
              <dt className="text-ink-body">{t.label}</dt>
              <dd className={`m-0 ${t.value === null ? "text-ink-muted" : "font-semibold text-ink"}`}>{t.value ?? PRICE_PENDING}</dd>
            </div>
          ))}
          <div className="flex flex-wrap justify-between gap-2 border-t-2 border-brand/25 py-2.5">
            <dt className="font-bold text-ink">ราคาสุทธิที่ต้องชำระ</dt>
            <dd className="m-0 font-bold text-ink-muted">{price === PRICE_PENDING ? PRICE_PENDING : `${price} · ภาษีมูลค่าเพิ่มรอยืนยัน`}</dd>
          </div>
        </dl>
        <p className="m-0 text-[13.5px] text-ink-muted">
          เงื่อนไขรอบบิล การต่ออายุ การยกเลิก และการคืนเงิน ({COMPLIANCE_DRAFT}):{" "}
          <Link href="/trust/billing" className="font-semibold text-brand">
            Trust Center หมวด Billing
          </Link>
        </p>
        <button type="button" disabled={!PAYMENTS_ENABLED} className="min-h-[52px] cursor-not-allowed rounded-full bg-line px-6 font-bold text-ink-muted">
          {PAYMENTS_OFF}
        </button>
        <Link href="/pricing" className="self-start font-semibold text-brand">
          ← กลับไปดูแพ็กเกจ
        </Link>
      </section>
    </AppShell>
  );
}
