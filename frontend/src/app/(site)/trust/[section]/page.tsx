import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { thaiDate } from "@/lib/dataStatus";
import { getStocks, stockAsOfDates } from "@/lib/stocks";
import { COMPLIANCE_DRAFT, TRUST_SECTIONS, trustHref, trustSection } from "@/lib/trust";

export function generateStaticParams() {
  return TRUST_SECTIONS.map((s) => ({ section: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const s = trustSection((await params).section);
  return s ? { title: `${s.title} (${s.en}) | Trust Center | FinLens AI`, description: s.summary } : { title: "Trust Center | FinLens AI" };
}

/** One Trust Center section: what the system does today, then what is still to decide. Always a draft. */
export default async function TrustSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const s = trustSection((await params).section);
  if (!s) notFound();
  // Data Licensing names the date of the Settrade figures Lensy explains (never the figures themselves)
  const stockDate = s.id === "data-licensing" ? stockAsOfDates(getStocks())[0] : undefined;

  return (
    <AppShell>
      <PageHeader label={`Trust Center · ${s.en}`} title={s.title} text={s.summary} pose="shield" />

      <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:p-7">
        <span className="self-start rounded-full bg-gold-soft px-3 py-1 text-[13px] font-bold text-gold-ink">{COMPLIANCE_DRAFT}</span>

        <section aria-labelledby="now-title" className="flex flex-col gap-2">
          <h2 id="now-title" className="m-0 text-[20px] font-bold">
            สิ่งที่ระบบทำในตอนนี้
          </h2>
          <ul className="m-0 flex flex-col gap-2 pl-5 text-[15.5px] leading-relaxed text-ink-body">
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
            {stockDate && <li>ข้อมูลหุ้นชุดปัจจุบันเป็นข้อมูล ณ {thaiDate(stockDate)} จาก Settrade ไม่ใช่ราคาปัจจุบัน</li>}
          </ul>
        </section>

        {s.pending && (
          <section aria-labelledby="pending-title" className="flex flex-col gap-2 rounded-xl border border-gold/40 bg-gold-soft/50 p-4">
            <h2 id="pending-title" className="m-0 text-[17px] font-bold text-gold-ink">
              ยังรอตัดสินใจหรือรอตรวจ
            </h2>
            <ul className="m-0 flex flex-col gap-1.5 pl-5 text-[14.5px] text-ink-body">
              {s.pending.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}

        {s.links && (
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {s.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-[14.5px] font-semibold text-brand no-underline hover:border-brand">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </article>

      <nav aria-label="หมวดอื่นใน Trust Center" className="flex flex-col gap-2">
        <Link href="/trust" className="self-start font-semibold text-brand">
          ← Trust Center ทุกหมวด
        </Link>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {TRUST_SECTIONS.filter((o) => o.id !== s.id).map((o) => (
            <li key={o.id}>
              <Link href={trustHref(o.id)} className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 text-[14px] text-ink-body no-underline hover:border-brand hover:text-brand">
                {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </AppShell>
  );
}
