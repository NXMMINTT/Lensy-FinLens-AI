import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { SignupDemo } from "@/components/finlens/pricing/SignupDemo";
import { PAYMENTS_OFF } from "@/lib/payments";
import { MEMBER_PLANS, type MemberPlanId } from "@/lib/plans";

export const metadata: Metadata = {
  title: "สมัครสมาชิก (สาธิต) | FinLens AI",
  description: "หน้าสาธิตการสมัครสมาชิก เลือกแพ็กเกจ ประเภทบัญชี และข้อตกลงแยกกัน ยังไม่เปิดขายและไม่เก็บข้อมูลส่วนตัว",
};

type Props = { searchParams: Promise<{ plan?: string }> };

/** Signup (brief V2 §4, prototype): a demonstration only; nothing is saved and nothing can be bought. */
export default async function SignupPage({ searchParams }: Props) {
  const asked = (await searchParams).plan;
  const plan = (MEMBER_PLANS.some((p) => p.id === asked) ? asked : "premium") as MemberPlanId;

  return (
    <AppShell>
      <PageHeader label="สมัครสมาชิก" title="เลือกแพ็กเกจ" mark="แล้วอ่านข้อตกลงก่อน" text="หน้าสาธิตขั้นตอนสมัคร: เลือกแพ็กเกจและประเภทบัญชี แล้วอ่านข้อกำหนด ประกาศความเป็นส่วนตัว และความยินยอมทางการตลาดแยกกัน" pose="checklist" />
      <p role="status" className="m-0 rounded-2xl border border-gold/40 bg-gold-soft px-4 py-3 text-[15px] font-semibold text-gold-ink">
        {PAYMENTS_OFF}
      </p>
      <SignupDemo initialPlan={plan} />
    </AppShell>
  );
}
