import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { StatusBadge } from "@/components/finlens/app/StatusBadge";
import { PrintButton } from "@/components/finlens/pro/PrintButton";
import { fundDataStatus, thaiDate } from "@/lib/dataStatus";
import { NOT_IN_DOCS } from "@/lib/disclaimer";
import { fundLinks } from "@/lib/fundLinks";
import { factsheetUrl, getVerifiedFunds } from "@/lib/funds";
import { docPct } from "@/lib/money";
import type { Fund, Sourced } from "@/lib/schema";
import { sourceRef } from "@/lib/sources";

export const metadata: Metadata = {
  title: "Evidence Report | FinLens Professional",
  description: "ที่มาของตัวเลขสำคัญของทุกกอง: ค่า เลขหน้า เอกสาร วันที่ และสถานะการตรวจ ข้อมูลเพื่อประกอบการวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน",
};

type Row = { k: string; s: Sourced<unknown>; text: string };

function row<T>(k: string, s: Sourced<T>, show: (v: T) => string): Row {
  return { k, s: s as Sourced<unknown>, text: s.value === null ? NOT_IN_DOCS : show(s.value) };
}

function rows(f: Fund): Row[] {
  return [
    row("ค่าธรรมเนียมการขาย", f.fees.frontEnd, docPct),
    row("ค่าธรรมเนียมการรับซื้อคืน", f.fees.backEnd, docPct),
    row("ค่าธรรมเนียมการจัดการ", f.fees.management, docPct),
    row("ค่าใช้จ่ายรวม (TER)", f.fees.ter, docPct),
    row("ค่าใช้จ่ายของกองทุนหลัก", f.fees.masterFundExpense, docPct),
    row("ระดับความเสี่ยง", f.riskLevel, (v) => `${v}/8`),
    row("นโยบายการลงทุน", f.policy, (v) => v),
    row("ตัวชี้วัด (Benchmark)", f.benchmarkName, (v) => v),
  ];
}

/**
 * Evidence Report (brief V2 §4 Professional: Research และรายงาน). Every key figure of every fund
 * with the page and document it came from, the data date and the check status, ready to print or
 * save as PDF. It only lays out what the fund pages already show; the CSV export stays a member
 * feature (/api/pro/export checks the plan on the server).
 */
export default function EvidenceReportPage() {
  const funds = getVerifiedFunds()
    .slice()
    .sort((a, b) => Number(a.meta.isSample) - Number(b.meta.isSample) || a.code.localeCompare(b.code));

  return (
    <AppShell>
      <header className="flex flex-col gap-2 rounded-2xl bg-navy p-6 text-white md:p-8 print:bg-white print:p-0 print:text-ink">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#E3C48F] print:text-gold-dark">Professional · Evidence Report</span>
        <StatusBadge className="self-start print:hidden" />
        <h1 className="m-0 text-[28px] font-bold leading-tight md:text-[36px]">ที่มาของตัวเลขสำคัญ ทุกกอง</h1>
        <p className="m-0 opacity-90">ค่า เลขหน้า เอกสาร วันที่ และสถานะการตรวจ ตามที่เอกสารของแต่ละกองระบุ</p>
        <span className="mt-2 flex flex-wrap gap-2">
          <PrintButton />
          <Link href="/pro" className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-5 font-bold text-white no-underline hover:bg-white/10 print:hidden">
            กลับไป Professional Desk
          </Link>
        </span>
      </header>

      {funds.map((f) => {
        const st = fundDataStatus(f);
        const fs = factsheetUrl(f);
        return (
          <section key={f.code} aria-labelledby={`ev-${f.code}`} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4 md:p-5 print:break-inside-avoid">
            <h2 id={`ev-${f.code}`} className="m-0 flex flex-wrap items-baseline gap-x-2 text-[18px] font-bold">
              <Link href={fundLinks.page(f.code)} className="text-ink no-underline hover:text-brand">
                {f.code}
              </Link>
              <span className="text-[14px] font-normal text-ink-muted">{f.nameTh.value}</span>
            </h2>
            <p className="m-0 text-[13.5px] text-ink-muted">
              {st.label}
              {st.asOf ? ` · ข้อมูล ณ ${thaiDate(st.asOf.value)}` : ""}
              {f.meta.isSample ? " · ข้อมูลตัวอย่าง ไม่ใช่กองทุนจริง" : ""}
              {f.meta.dataSource ? ` · ${f.meta.dataSource}` : ""}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px] sm:min-w-[520px]">
                <thead>
                  <tr className="border-b border-line text-ink-muted">
                    <th className="p-2 font-semibold">รายการ</th>
                    <th className="p-2 font-semibold">ค่า</th>
                    <th className="hidden p-2 font-semibold sm:table-cell">ที่มา</th>
                  </tr>
                </thead>
                <tbody>
                  {rows(f).map((r) => (
                    <tr key={r.k} className="border-b border-line-subtle last:border-0 align-top">
                      <td className="p-2 text-ink-body">{r.k}</td>
                      <td className={`p-2 ${r.s.value === null ? "text-ink-faint" : "font-semibold text-ink"}`}>
                        {r.text}
                        {r.s.value !== null && <span className="block text-[12px] font-normal text-ink-muted sm:hidden">{sourceRef(r.s.page, r.s.source)}</span>}
                      </td>
                      <td className="hidden p-2 text-ink-muted sm:table-cell">{r.s.value === null ? "—" : sourceRef(r.s.page, r.s.source)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {fs && (
              <a href={fs} target="_blank" rel="noopener noreferrer" className="self-start break-all text-[13.5px] font-semibold text-brand">
                Factsheet ↗
              </a>
            )}
          </section>
        );
      })}

      <p className="m-0 text-[13.5px] text-ink-muted">ข้อมูลเพื่อประกอบการวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน ผู้ประกอบวิชาชีพควรตรวจกับเอกสารต้นทางก่อนใช้</p>
    </AppShell>
  );
}
