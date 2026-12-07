import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { AppShell } from "@/components/finlens/app/AppShell";
import { DisclosureBox } from "@/components/finlens/app/DisclosureBox";
import { LayoutChart } from "@/components/finlens/indicators/LayoutChart";
import { indicatorDisclosure } from "@/lib/disclosures";
import { canOffer, DETAIL_ROWS, indicator, INDICATORS, PENDING, STATUS_LABEL } from "@/lib/indicators";

import { StatusBadge } from "@/components/finlens/app/StatusBadge";
type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return INDICATORS.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = indicator((await params).id);
  return { title: i ? `${i.name} | Indicator Store | FinLens AI` : "ไม่พบเครื่องมือ | FinLens AI" };
}

/**
 * One indicator: the rows the brief asks for (owner, how to use, chart, video, test results, limits,
 * prices, rights). A row Trinity has not confirmed shows "รอ Trinity ยืนยัน", never a guess.
 */
export default async function IndicatorPage({ params }: Props) {
  const i = indicator((await params).id);
  if (!i) notFound();
  // off until Trinity confirms owner, licence and price (and then only with the server's indicators right)
  const offer = canOffer(i);

  return (
    <AppShell>
      <nav aria-label="breadcrumb" className="text-[14px] text-ink-muted">
        <Link href="/indicators" className="text-ink-muted no-underline hover:text-brand">
          Indicator Store
        </Link>{" "}
        / <span className="text-ink-body">{i.name}</span>
      </nav>

      <header className="flex flex-col gap-2 rounded-2xl bg-navy p-6 text-white md:p-8">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E3C48F]">Partner Collection · {i.partner}</span>
        <StatusBadge className="self-start" />
        <h1 className="m-0 text-[30px] font-bold leading-tight md:text-[40px]">{i.name}</h1>
        <span className="self-start rounded-full bg-white/15 px-3 py-1 text-[13.5px] font-bold">สถานะ: {STATUS_LABEL[i.status]}</span>
      </header>

      <DisclosureBox d={indicatorDisclosure(i)} />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
        <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
          <h2 className="m-0 text-[18px] font-bold">กราฟตัวอย่าง</h2>
          <LayoutChart />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={!offer} className="inline-flex min-h-[44px] items-center rounded-full bg-brand px-5 font-bold text-white disabled:opacity-50">
              ทดลองใช้
            </button>
            <button type="button" disabled={!offer} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-brand px-5 font-bold text-brand disabled:opacity-50">
              ซื้อสิทธิใช้งาน
            </button>
          </div>
          <p className="m-0 text-[13px] text-ink-muted">ยังไม่เปิดให้ทดลองหรือซื้อ จนกว่า Trinity จะยืนยันรายละเอียด ราคา และสิทธิจำหน่าย</p>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="m-0 text-[18px] font-bold">รายละเอียดผลิตภัณฑ์</h2>
          <dl className="m-0 mt-2 flex flex-col">
            <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
              <dt className="text-[14.5px] text-ink-body">ชื่อผลิตภัณฑ์</dt>
              <dd className="m-0 font-semibold text-ink">{i.name}</dd>
            </div>
            {DETAIL_ROWS.map((r) => {
              const v = i[r.key];
              return (
                <div key={r.key} className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5 last:border-0">
                  <dt className="text-[14.5px] text-ink-body">{r.label}</dt>
                  <dd className="m-0 text-right">{v === null ? <span className="text-[14px] text-sun-ink">{PENDING}</span> : <span className="font-semibold text-ink">{String(v)}</span>}</dd>
                </div>
              );
            })}
          </dl>
        </section>
      </div>

      <p className="m-0 text-[13.5px] text-ink-muted">Indicator ใช้ข้อมูลราคาในอดีต ไม่รับประกันผลในอนาคต และไม่ใช่คำแนะนำการลงทุน</p>
      <CommunityEntry roomId="indicator-lab" title="เข้าห้อง Indicator Lab" text="เรียนรู้วิธีใช้ Indicator ถามตอบ และดูสูตรกับข้อมูลต้นทางไปด้วยกัน" />
    </AppShell>
  );
}
