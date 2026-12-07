import type { Metadata } from "next";
import Link from "next/link";

import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { AppShell } from "@/components/finlens/app/AppShell";
import { DisclosureBox } from "@/components/finlens/app/DisclosureBox";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { PARTNER_DISCLOSURE } from "@/lib/disclosures";
import { canConnect, PARTNER_PENDING, PARTNER_ROWS, PARTNERS } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Trinity & Partners | FinLens AI",
  description: "บริการของพาร์ตเนอร์ บทบาท และผลประโยชน์ตามสัญญา แสดงเมื่อพาร์ตเนอร์ยืนยันแล้ว",
};

/**
 * Partner Gateway (brief V2 sitemap 04, roadmap). Before anyone connects to a partner the page shows
 * the partner's role and the benefits under the contract (brief §5). None is confirmed yet, so each
 * says "รอพาร์ตเนอร์ยืนยัน" and there is no connect button.
 */
export default function PartnersPage() {
  return (
    <AppShell>
      <PageHeader label="Trinity & Partners" title="บริการของพาร์ตเนอร์" mark="บทบาทชัด ผลประโยชน์เปิดเผย" text="ก่อนเชื่อมต่อบริการของพาร์ตเนอร์ คุณจะเห็นว่าใครให้บริการอะไร และใครได้ประโยชน์อะไรตามสัญญา ข้อมูลจะแสดงเมื่อพาร์ตเนอร์ยืนยันเป็นลายลักษณ์อักษรแล้ว" pose="shield" />

      <DisclosureBox d={PARTNER_DISCLOSURE} />

      {PARTNERS.map((p) => (
        <section key={p.id} aria-labelledby={`p-${p.id}`} className="flex flex-col gap-3 rounded-2xl border border-gold/40 bg-surface p-5 md:p-6">
          <h2 id={`p-${p.id}`} className="m-0 flex flex-wrap items-center gap-2 text-[22px] font-bold">
            {p.name}
            {!canConnect(p) && <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[12.5px] font-bold text-gold-ink">{PARTNER_PENDING}</span>}
          </h2>
          <dl className="m-0 flex flex-col">
            {PARTNER_ROWS.map((r) => (
              <div key={r.key} className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5 last:border-0">
                <dt className="text-[14.5px] text-ink-body">{r.label}</dt>
                <dd className={`m-0 ${p[r.key] === null ? "text-[14px] text-ink-muted" : "font-semibold text-ink"}`}>{p[r.key] ?? PARTNER_PENDING}</dd>
              </div>
            ))}
          </dl>
          <p className="m-0 text-[14px] text-ink-muted">
            เกี่ยวข้องกับ:{" "}
            {p.touches.map((t, i) => (
              <span key={t.href}>
                {i > 0 && " · "}
                <Link href={t.href} className="font-semibold text-brand">
                  {t.label}
                </Link>
              </span>
            ))}
          </p>
          {!canConnect(p) && <p className="m-0 rounded-xl bg-line-subtle px-4 py-3 text-[14px] text-ink-muted">ยังเชื่อมต่อไม่ได้ จนกว่าบทบาท บริการ ผลประโยชน์ตามสัญญา และวิธีเชื่อมต่อจะได้รับการยืนยันครบ</p>}
        </section>
      ))}

      <p className="m-0 text-[13.5px] text-ink-muted">FinLens เปิดเผยความสัมพันธ์และผลประโยชน์กับพาร์ตเนอร์ทุกราย การแสดงผลิตภัณฑ์ของพาร์ตเนอร์ไม่ใช่คำแนะนำการลงทุน</p>
      <CommunityEntry roomId="trinity-indicator-club" title="ห้องเฉพาะลูกค้า Trinity" text="เปิดได้เมื่อ Trinity อนุมัติเท่านั้น ตอนนี้แสดงเป็นแนวคิด ยังไม่มีห้องและไม่มีสัญญาณซื้อขาย" />
    </AppShell>
  );
}
