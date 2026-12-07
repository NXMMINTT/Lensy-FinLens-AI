"use client";

import Link from "next/link";
import { useState } from "react";

import { COMPLIANCE_DRAFT } from "@/lib/legal";
import { ACCOUNT_TYPES, PAYMENTS_OFF, SIGNUP_CONSENTS } from "@/lib/payments";
import { MEMBER_PLANS, memberPriceText, PROPOSAL_LABEL, type Billing, type MemberPlanId } from "@/lib/plans";

/**
 * Signup demo (brief V2 §4–5): plan, account type, then Terms, Privacy and Marketing as separate
 * ticks. It asks for no name, email or phone, and nothing here is saved or sent: the choices only
 * build the link to the Checkout demo.
 */
export function SignupDemo({ initialPlan }: { initialPlan: MemberPlanId }) {
  const paid = MEMBER_PLANS.filter((p) => p.id !== "free");
  const [plan, setPlan] = useState<MemberPlanId>(paid.some((p) => p.id === initialPlan) ? initialPlan : "premium");
  const [billing, setBilling] = useState<Billing>("monthly");
  const [type, setType] = useState<string>(initialPlan === "professional" ? "professional" : initialPlan === "enterprise" ? "enterprise" : "investor");
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const ready = SIGNUP_CONSENTS.every((c) => !c.required || ticks[c.id]);
  const chosen = MEMBER_PLANS.find((p) => p.id === plan)!;

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="m-0 flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5">
        <legend className="px-1 text-[17px] font-bold">1. แพ็กเกจ</legend>
        <span className="self-start rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{PROPOSAL_LABEL}</span>
        <div className="grid gap-2 sm:grid-cols-3">
          {paid.map((p) => (
            <label key={p.id} className={`flex min-h-[64px] cursor-pointer flex-col justify-center rounded-xl border px-4 py-2 ${plan === p.id ? "border-brand bg-brand-soft" : "border-line"}`}>
              <span className="flex items-center gap-2 font-bold">
                <input type="radio" name="plan" checked={plan === p.id} onChange={() => setPlan(p.id)} className="accent-[#087653]" />
                {p.name}
              </span>
              <span className="text-[13.5px] text-ink-muted">{memberPriceText(p, "monthly")}</span>
            </label>
          ))}
        </div>
        <div role="radiogroup" aria-label="รอบบิล" className="mt-1 flex gap-2">
          {(["monthly", "yearly"] as const).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={billing === b}
              onClick={() => setBilling(b)}
              className={`min-h-[44px] rounded-full px-4 text-[14.5px] font-bold ${billing === b ? "bg-brand text-white" : "border border-line text-ink-muted"}`}
            >
              {b === "monthly" ? "รายเดือน" : "รายปี"}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5">
        <legend className="px-1 text-[17px] font-bold">2. ประเภทบัญชี</legend>
        {ACCOUNT_TYPES.map((t) => (
          <label key={t.id} className="flex min-h-[44px] cursor-pointer items-center gap-3">
            <input type="radio" name="type" checked={type === t.id} onChange={() => setType(t.id)} className="accent-[#087653]" />
            <span className="flex flex-col">
              <b className="text-[15px]">{t.label}</b>
              <span className="text-[13px] text-ink-muted">{t.text}</span>
            </span>
          </label>
        ))}
        <p className="m-0 text-[13px] text-ink-muted">บัญชีจริงจะเข้าสู่ระบบด้วย LINE หน้าสาธิตนี้จึงไม่ถามชื่อ อีเมล หรือเบอร์โทรศัพท์</p>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5">
        <legend className="px-1 text-[17px] font-bold">3. ข้อตกลงและความเป็นส่วนตัว</legend>
        <span className="self-start rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{COMPLIANCE_DRAFT}</span>
        {SIGNUP_CONSENTS.map((c) => (
          <label key={c.id} className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1">
            <input type="checkbox" checked={Boolean(ticks[c.id])} onChange={(e) => setTicks({ ...ticks, [c.id]: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#087653]" />
            <span className="text-[15px]">
              {c.label}{" "}
              <Link href={c.href} target="_blank" className="text-[13.5px] font-semibold text-brand">
                อ่าน
              </Link>
              {c.required && <span className="text-[12.5px] text-danger-ink"> · จำเป็น</span>}
            </span>
          </label>
        ))}
      </fieldset>

      {ready ? (
        <Link
          href={`/checkout?plan=${plan}&billing=${billing}`}
          className="inline-flex min-h-[52px] items-center justify-center self-start rounded-full bg-brand px-6 font-bold text-white no-underline hover:bg-brand-dark"
        >
          ไปหน้าสรุปยอด (สาธิต) · {chosen.name} {memberPriceText(chosen, billing)}
        </Link>
      ) : (
        <span aria-disabled="true" className="inline-flex min-h-[52px] items-center justify-center self-start rounded-full bg-line px-6 font-bold text-ink-muted">
          ติ๊กข้อตกลงที่จำเป็นก่อนไปต่อ
        </span>
      )}
      <p className="m-0 text-[13px] text-ink-muted">{PAYMENTS_OFF} · ตัวเลือกในหน้านี้ไม่ได้บันทึกหรือส่งไปที่ใด</p>
    </div>
  );
}
