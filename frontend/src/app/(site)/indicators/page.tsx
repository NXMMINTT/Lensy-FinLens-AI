import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { LayoutChart } from "@/components/finlens/indicators/LayoutChart";
import { INDICATORS, PENDING, STATUS_LABEL } from "@/lib/indicators";

export const metadata: Metadata = {
  title: "Indicator Store | FinLens AI",
  description: "เลือกเครื่องมือวิเคราะห์ให้ตรงกับสิ่งที่ต้องการ Trinity Indicators ยังไม่เปิดจำหน่าย รายละเอียด ราคา และสิทธิรอ Trinity ยืนยัน",
};

/** Indicator Store (brief 07): partner tools, ready for trials and sales once the partner confirms. */
export default function IndicatorStorePage() {
  return (
    <AppShell>
      <PageHeader
        label="Indicator Store"
        title="เลือกเครื่องมือ"
        mark="ให้ตรงกับสิ่งที่ต้องการวิเคราะห์"
        text="เครื่องมือวิเคราะห์และผลิตภัณฑ์จากพาร์ตเนอร์ ทุกตัวบอกเจ้าของ วิธีใช้ ข้อจำกัด และเงื่อนไขสิทธิก่อนเปิดให้ทดลองหรือจำหน่าย"
        badge={<span className="rounded-full border border-cloud/30 px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-wider text-ink">Partner Collection · ข้อเสนอความร่วมมือ</span>}
      />

      <section aria-labelledby="trinity-title" className="grid gap-6 rounded-card border border-line bg-surface p-5 md:grid-cols-[1.1fr_1fr] md:p-7">
        <div className="flex flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">Partner Collection</span>
          <h2 id="trinity-title" className="m-0 text-[24px] font-bold">
            Trinity Indicators
          </h2>
          <LayoutChart />
        </div>
        <div className="flex flex-col gap-3">
          <ul className="m-0 flex list-none flex-col divide-y divide-line overflow-hidden rounded-card border border-line p-0">
            {INDICATORS.map((i) => (
              <li key={i.id}>
                <Link href={`/indicators/${i.id}`} className="group flex items-center gap-3 px-5 py-4 text-ink no-underline transition duration-base hover:bg-ink/[0.03]">
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <b className="text-[17px]">{i.name}</b>
                      <span className="rounded-full border border-gold/40 px-2.5 py-0.5 text-[12px] font-semibold text-gold-ink">{STATUS_LABEL[i.status]}</span>
                    </span>
                    <span className="text-[14px] text-ink-muted">ชื่อเครื่องมือที่เคยมีการนำเสนอ · ราคา: {PENDING}</span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-ink-faint transition duration-base group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 text-[14px] text-ink-muted">รายละเอียดผลิตภัณฑ์ ราคา และสิทธิจำหน่ายรอ Trinity ยืนยัน · สถานะ: ยังไม่เปิดจำหน่าย</p>
          {/* the store's action, shown but closed until Trinity confirms (as in the brief's mock-up) */}
          {INDICATORS.every((i) => i.status === "not-for-sale") && (
            <span aria-disabled="true" className="flex min-h-[48px] items-center justify-center rounded-full bg-ink/[0.06] text-[15px] font-semibold text-ink-faint">
              {STATUS_LABEL["not-for-sale"]}
            </span>
          )}
        </div>
      </section>

      <p className="m-0 text-[13.5px] text-ink-muted">
        Indicator เป็นเครื่องมือช่วยวิเคราะห์จากข้อมูลในอดีต ไม่ได้รับประกันผล และไม่ใช่คำแนะนำการลงทุน · ดูราคาแพ็กเกจได้ที่{" "}
        <Link href="/pricing" className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          แพ็กเกจและราคา
        </Link>
      </p>
    </AppShell>
  );
}
