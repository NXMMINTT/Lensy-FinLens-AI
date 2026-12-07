import type { Metadata } from "next";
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
        pose="chart"
        badge={<span className="rounded-full border border-white/40 px-2 py-0.5 text-[11.5px] font-bold uppercase tracking-wider text-white">Partner Collection · ข้อเสนอความร่วมมือ</span>}
      />

      <section aria-labelledby="trinity-title" className="grid gap-5 rounded-[24px] border border-line bg-surface p-5 md:grid-cols-[1.1fr_1fr] md:p-6">
        <div className="flex flex-col gap-3">
          <span className="text-[13px] font-bold uppercase tracking-wider text-gold">Partner Collection</span>
          <h2 id="trinity-title" className="m-0 text-[24px] font-bold">
            Trinity Indicators
          </h2>
          <LayoutChart />
        </div>
        <div className="flex flex-col gap-3">
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {INDICATORS.map((i) => (
              <li key={i.id}>
                <Link href={`/indicators/${i.id}`} className="flex flex-col gap-1.5 rounded-[20px] border border-line p-4 text-ink no-underline transition hover:border-brand">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <b className="text-[18px]">{i.name}</b>
                    <span className="rounded-full bg-sun-soft px-2.5 py-0.5 text-[12.5px] font-bold text-sun-ink">{STATUS_LABEL[i.status]}</span>
                  </span>
                  <span className="text-[14px] text-ink-muted">ชื่อเครื่องมือที่เคยมีการนำเสนอ</span>
                  <span className="text-[13.5px] text-ink-body">ราคา: {PENDING}</span>
                  <span className="text-[14px] font-semibold text-brand">ดูรายละเอียด →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 rounded-xl bg-brand-tint px-3.5 py-2.5 text-[13.5px] text-ink-body">รายละเอียดผลิตภัณฑ์ ราคา และสิทธิจำหน่ายรอ Trinity ยืนยัน · สถานะ: ยังไม่เปิดจำหน่าย</p>
        </div>
      </section>

      <p className="m-0 text-[13.5px] text-ink-muted">
        Indicator เป็นเครื่องมือช่วยวิเคราะห์จากข้อมูลในอดีต ไม่ได้รับประกันผล และไม่ใช่คำแนะนำการลงทุน · ดูราคาแพ็กเกจได้ที่{" "}
        <Link href="/pricing" className="font-semibold text-brand">
          แพ็กเกจและราคา
        </Link>
      </p>
    </AppShell>
  );
}
