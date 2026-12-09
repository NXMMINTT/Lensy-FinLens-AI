"use client";

import Link from "next/link";
import { useState } from "react";

import type { CompareFund } from "@/lib/compare";
import { firstYearCostGap } from "@/lib/costGap";
import { fundLinks } from "@/lib/fundLinks";
import { thaiDate } from "@/lib/dataStatus";
import { NOT_IN_DOCS, totalCostLabel } from "@/lib/disclaimer";
import { baht, docPct, pct } from "@/lib/money";
import type { ReturnPeriod, Sourced } from "@/lib/schema";
import { sourceRef } from "@/lib/sources";

import { NavValue } from "../fund/NavValue";
import { GlossaryTip } from "../learn/GlossaryTip";

const AMOUNT_PRESETS = [10_000, 100_000, 500_000, 1_000_000];
const RETURN_ROWS: { period: ReturnPeriod; label: string }[] = [
  { period: "1y", label: "ผลตอบแทนย้อนหลัง 1 ปี" },
  { period: "3y", label: "ผลตอบแทนย้อนหลัง 3 ปี (ต่อปี)" },
  { period: "5y", label: "ผลตอบแทนย้อนหลัง 5 ปี (ต่อปี)" },
];

function Cell<T>({ s, render }: { s: Sourced<T>; render: (v: T) => React.ReactNode }) {
  if (s.value === null) return <span className="text-[13.5px] text-ink-faint">{NOT_IN_DOCS}</span>;
  return <span title={sourceRef(s.page, s.source)}>{render(s.value)}</span>;
}

/**
 * The comparison table of /compare (brief 02): the funds side by side (type, cost, risk, past returns,
 * data date) and the first-year cost gap in baht for an amount the person types. No ranking: the
 * table never says which fund is better.
 */
export function CompareOverview({ funds }: { funds: CompareFund[] }) {
  const [amount, setAmount] = useState(100_000);
  const principal = Math.max(0, Math.min(100_000_000, Math.round(amount) || 0));
  const gap = firstYearCostGap(principal, funds);
  const anyEstimate = funds.some((f) => f.costIsEstimate);
  const returns = RETURN_ROWS.filter((r) => funds.some((f) => f.overview.pastReturns.some((p) => p.period === r.period && p.fund.value !== null)));

  const rows: { label: React.ReactNode; cell: (f: CompareFund) => React.ReactNode }[] = [
    { label: "ประเภท", cell: (f) => <Cell s={f.overview.type} render={(v) => v} /> },
    { label: "นโยบายการลงทุน", cell: (f) => <Cell s={f.overview.policy} render={(v) => <span className="text-[13.5px] leading-snug">{v}</span>} /> },
    { label: "กองทุนหลัก", cell: (f) => <Cell s={f.overview.masterFundName} render={(v) => v} /> },
    {
      label: (
        <>
          {totalCostLabel(anyEstimate)} <GlossaryTip id="ter" />
        </>
      ),
      cell: (f) => (f.annualCostRate === null ? <span className="text-[13.5px] text-ink-faint">คำนวณไม่ได้</span> : <b className="font-logo text-[18px] text-ink">{pct(f.annualCostRate)}</b>),
    },
    {
      label: (
        <>
          ระดับความเสี่ยง <GlossaryTip id="risk-level" />
        </>
      ),
      cell: (f) => <Cell s={f.overview.riskLevel} render={(v) => <b>{v}/8</b>} />,
    },
    {
      label: (
        <>
          NAV ต่อหน่วย <GlossaryTip id="nav" />
        </>
      ),
      cell: (f) => <NavValue nav={f.overview.nav} navDate={f.overview.navDate} />,
    },
    { label: "ตัวชี้วัด (Benchmark)", cell: (f) => <Cell s={f.overview.benchmarkName} render={(v) => <span className="text-[13.5px] leading-snug">{v}</span>} /> },
    ...returns.map((r) => ({
      label: (
        <>
          {r.label} <span className="block text-[12px] text-ink-faint">กองทุน / ตัวชี้วัด (Benchmark)</span>
        </>
      ),
      cell: (f: CompareFund) => {
        const p = f.overview.pastReturns.find((x) => x.period === r.period);
        if (!p) return <span className="text-[13.5px] text-ink-faint">{NOT_IN_DOCS}</span>;
        return (
          <span className="flex flex-wrap gap-x-1.5">
            <Cell s={p.fund} render={(v) => <b>{docPct(v)}</b>} />
            <span className="text-ink-faint">/</span>
            <Cell s={p.benchmark} render={(v) => docPct(v)} />
          </span>
        );
      },
    })),
    { label: "ข้อมูล ณ วันที่", cell: (f) => <Cell s={f.asOfDate} render={(v) => thaiDate(v)} /> },
  ];

  return (
    <section aria-labelledby="overview-title" className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 md:p-6">
      <div className="flex flex-col gap-1 px-1">
        <h2 id="overview-title" className="m-0 text-[20px] font-bold">
          ตารางเปรียบเทียบ
        </h2>
        <p className="m-0 text-[13.5px] text-ink-muted">ตามที่เอกสารของแต่ละกองระบุ ชี้ที่ตัวเลขเพื่อดูหน้าเอกสาร ผลตอบแทนในอดีตไม่ได้ยืนยันผลในอนาคต</p>
      </div>

      <div className="overflow-x-auto">
        {/* two funds fit a phone; three or four scroll sideways */}
        <table className="w-full table-fixed border-collapse text-left text-[14px] sm:text-[15px]" style={{ minWidth: 90 + 118 * funds.length }}>
          <colgroup>
            <col className="w-[30%] sm:w-[28%]" />
            {funds.map((f) => (
              <col key={f.code} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line">
              <th className="p-2.5 text-[13px] font-semibold text-ink-muted">ข้อมูล</th>
              {funds.map((f, i) => (
                <th key={f.code} className="p-2.5 align-top">
                  <span className="block text-[12px] font-semibold text-ink-muted">กองทุนที่ {i + 1}</span>
                  <Link href={fundLinks.page(f.code)} className="block font-bold text-ink underline-offset-4 hover:text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                    {f.code}
                  </Link>
                  <span className="line-clamp-2 text-[12.5px] font-normal leading-snug text-ink-muted">{f.nameTh}</span>
                  {f.isSample && <span className="mt-1 inline-block rounded-full bg-sun-soft px-2 py-0.5 text-[11.5px] font-bold text-sun-ink">ข้อมูลตัวอย่าง</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-line-subtle last:border-0">
                <th scope="row" className="p-2 align-top text-[13px] font-semibold text-ink-body sm:p-2.5 sm:text-[14px]">
                  {r.label}
                </th>
                {funds.map((f) => (
                  <td key={f.code} className="break-words p-2 align-top text-ink sm:p-2.5">
                    {r.cell(f)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 rounded-card border border-line bg-ink/[0.03] p-4 md:grid-cols-[1fr_1.2fr] md:items-center md:p-5">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">เงินลงทุนสมมติ (บาท)</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="min-h-[44px] rounded-xl border border-line bg-surface px-3 text-[17px] text-ink focus:border-ink"
          />
          <span className="flex flex-wrap gap-1.5">
            {AMOUNT_PRESETS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(v)}
                className={`rounded-full border px-2.5 py-0.5 text-[13px] ${amount === v ? "border-ink bg-ink text-surface" : "border-line text-ink-muted hover:border-ink/40"}`}
              >
                {v.toLocaleString("th-TH")}
              </button>
            ))}
          </span>
        </label>
        <div className="flex flex-col gap-1 rounded-2xl bg-surface p-4" aria-live="polite">
          <span className="text-[14px] font-semibold text-ink-body">ส่วนต่างค่าใช้จ่ายปีแรกโดยประมาณ</span>
          {gap === null ? (
            <span className="text-[14px] text-ink-muted">ต้องมีต้นทุนต่อปีรวมอย่างน้อย 2 กองจึงหาส่วนต่างได้</span>
          ) : (
            <b className="font-logo text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-ink">{baht(gap)}</b>
          )}
          <span className="text-[12.5px] text-ink-muted">
            เงินลงทุน × ต้นทุนต่อปีรวมของแต่ละกอง{funds.length > 2 ? " (กองที่สูงสุดเทียบกับต่ำสุด)" : ""} · สมมติเงินลงทุนคงที่ตลอดปี ไม่ใช่ค่าธรรมเนียมที่เกิดขึ้นจริง
            {anyEstimate ? " · บางกองเป็นตัวเลขประมาณ" : ""}
          </span>
        </div>
      </div>
      <p className="m-0 px-1 text-[13px] text-ink-muted">เทียบข้อมูลเคียงกันเท่านั้น ไม่ได้จัดอันดับว่ากองใดดีที่สุด ค่าธรรมเนียมต่ำกว่าไม่ได้แปลว่ากองนั้นเหมาะกับทุกคน</p>
    </section>
  );
}
