import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { SITEMAP, STATUS_LABEL, type PageStatus } from "@/lib/sitemap";
import { COMPLIANCE_DRAFT, TRUST_SECTIONS, trustHref } from "@/lib/trust";

export const metadata: Metadata = {
  title: "Trust Center | FinLens AI",
  description: "ข้อกำหนด ความเป็นส่วนตัว คุกกี้ ความเสี่ยง การใช้ AI สิทธิการใช้ข้อมูล การชำระเงิน พาร์ตเนอร์ ชุมชน และข้อกำหนดสำหรับมืออาชีพ ในที่เดียว",
};

const STATUS_CHIP: Record<PageStatus, string> = {
  working: "bg-brand-soft text-brand",
  prototype: "bg-gold-soft text-gold-ink",
  roadmap: "bg-line text-ink-muted",
};

/**
 * Trust Center (brief V2 §5): the ten legal sections, each a draft until compliance has checked it,
 * then the state of every page so nobody mistakes a prototype for a working service.
 */
export default function TrustPage() {
  return (
    <AppShell>
      <PageHeader label="Trust Center" title="ความโปร่งใส" mark="ในที่เดียว" text="ข้อกำหนด ความเป็นส่วนตัว ความเสี่ยง การใช้ AI และสิทธิการใช้ข้อมูล ทุกหมวดบอกเฉพาะสิ่งที่ระบบทำจริงในตอนนี้ และบอกตรง ๆ ว่าเรื่องไหนยังรอตัดสินใจ" pose="shield" />

      <p className="m-0 rounded-2xl border border-gold/40 bg-gold-soft px-5 py-3 text-[14.5px] font-semibold text-gold-ink">
        {COMPLIANCE_DRAFT} · ข้อความทุกหมวดเป็นร่างเพื่อการพัฒนา ยังไม่มีผลเป็นข้อตกลง
      </p>

      <section aria-labelledby="sections-title" className="flex flex-col gap-3">
        <h2 id="sections-title" className="m-0 text-[22px] font-bold">
          หมวดทั้งหมด
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {TRUST_SECTIONS.map((s) => (
            <li key={s.id}>
              <Link href={trustHref(s.id)} className="flex h-full flex-col gap-1.5 rounded-2xl border border-line bg-surface p-5 text-ink no-underline transition hover:border-brand">
                <span className="text-[12.5px] font-semibold uppercase tracking-wide text-ink-muted">{s.en}</span>
                <b className="text-[18px]">{s.title}</b>
                <span className="text-[14.5px] text-ink-body">{s.summary}</span>
                <span className="mt-1 self-start rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{COMPLIANCE_DRAFT}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="status" aria-labelledby="status-title" className="flex scroll-mt-24 flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="status-title" className="m-0 text-[22px] font-bold">
          สถานะของแต่ละหน้า
        </h2>
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[14px]">
          {(Object.keys(STATUS_LABEL) as PageStatus[]).map((k) => (
            <li key={k} className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-bold ${STATUS_CHIP[k]}`}>
                {STATUS_LABEL[k].en} · {STATUS_LABEL[k].th}
              </span>
              <span className="text-ink-body">{STATUS_LABEL[k].text}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5">
          {SITEMAP.map((g) => (
            <div key={g.id} className="flex flex-col">
              <h3 className="m-0 mb-1 text-[16px] font-bold">{g.title}</h3>
              <ul className="m-0 flex list-none flex-col p-0">
                {g.pages
                  .filter((p) => p.menu !== false)
                  .map((p) => (
                    <li key={p.href} className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle py-2 last:border-0">
                      <Link href={p.href} className="font-semibold text-ink no-underline hover:text-brand">
                        {p.label}
                      </Link>
                      <span className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-bold ${STATUS_CHIP[p.status]}`}>{STATUS_LABEL[p.status].en}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
