"use client";

import Link from "next/link";
import { useState } from "react";

import { feeBreakdown } from "@/lib/feeBreakdown";
import { baht } from "@/lib/money";
import { DEFAULT_ANNUAL_RETURN, MAX_YEARS, MIN_YEARS, trueCost } from "@/lib/trueCost";

import { GlossaryTip } from "../learn/GlossaryTip";

const AMOUNT_PRESETS = [10_000, 100_000, 500_000, 1_000_000];

export type FeeXRayFund = { code: string; nameTh: string; costPct: number; isEstimate: boolean };

function Slider({
  label,
  value,
  shown,
  min,
  max,
  step,
  onChange,
  tip,
}: {
  label: React.ReactNode;
  value: number;
  shown: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  tip?: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-center justify-between gap-2 font-semibold">
        <span className="flex items-center gap-1.5">
          {label} {tip}
        </span>
        <b className="font-logo text-ink">{shown}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range my-2 w-full"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
      <span className="flex justify-between text-[13px] text-ink-faint">
        <span>{min}</span>
        <span>{max}</span>
      </span>
    </label>
  );
}

/**
 * Fee X-Ray Calculator (brief 04): every input moves the result at once. It uses the same audited
 * trueCost() as the rest of the site (no buy or sell fee here: only the assumed yearly cost), and
 * splits the gap into the fees actually charged and the growth those fees would have earned.
 * A fund handed over by ?fund= starts the cost at that fund's total yearly cost.
 */
export function FeeXRayCalc({ fund }: { fund: FeeXRayFund | null }) {
  const [amount, setAmount] = useState(100_000);
  const [years, setYears] = useState(10);
  // starts at the brief's example (5% before costs); a fund page link starts at the site's usual 6%
  const [returnPct, setReturnPct] = useState(fund ? DEFAULT_ANNUAL_RETURN * 100 : 5);
  const [costPct, setCostPct] = useState(fund ? Math.round(fund.costPct * 100) / 100 : 1.2);

  const principal = Math.max(0, Math.min(100_000_000, Math.round(amount) || 0));
  const input = { principal, years, annualReturn: returnPct / 100, frontEnd: 0, backEnd: 0, annualCost: Math.min(costPct, 99) / 100 };
  const r = trueCost(input);
  const b = feeBreakdown(input, r);

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="ปรับตัวเลข" className="grid gap-x-10 gap-y-6 rounded-card border border-line bg-surface p-5 md:grid-cols-2 md:p-7">
        <label className="flex flex-col gap-2">
          <span className="font-semibold">เงินลงทุนเริ่มต้น (บาท)</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="min-h-[44px] rounded-btn border border-line bg-surface px-3 font-logo text-[17px] text-ink focus:border-ink focus:outline-none"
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
        <Slider label="ระยะเวลาลงทุน" value={years} shown={`${years} ปี`} min={MIN_YEARS} max={MAX_YEARS} step={1} onChange={setYears} />
        <Slider
          label="ผลตอบแทนก่อนค่าใช้จ่ายที่สมมติ"
          value={returnPct}
          shown={`${returnPct.toFixed(1)}%/ปี`}
          min={0}
          max={12}
          step={0.5}
          onChange={setReturnPct}
          tip={<GlossaryTip id="compounding" />}
        />
        <Slider
          label="ค่าใช้จ่ายรวมที่สมมติ"
          value={costPct}
          shown={`${costPct.toFixed(2)}%/ปี`}
          min={0}
          max={3}
          step={0.05}
          onChange={setCostPct}
          tip={<GlossaryTip id="ter" />}
        />
        {fund && (
          <p className="m-0 rounded-btn bg-ink/[0.04] px-3 py-2 text-[14px] text-ink-body md:col-span-2">
            เริ่มจากต้นทุนต่อปีรวม{fund.isEstimate ? " (ประมาณ)" : ""} ของ{" "}
            <Link href={`/funds/${encodeURIComponent(fund.code)}`} className="font-bold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              {fund.nameTh}
            </Link>{" "}
            {fund.costPct.toFixed(2)}% ต่อปี · เลื่อนเพื่อลองค่าอื่นได้
          </p>
        )}
      </section>

      <section aria-labelledby="xray-result" aria-live="polite" className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5 md:p-7">
        <h2 id="xray-result" className="m-0 text-[20px] font-bold">
          มูลค่าเงินลงทุนเมื่อสิ้นสุดระยะเวลา
        </h2>
        <div className="flex flex-col gap-4">
          {[
            { label: "ก่อนหักค่าใช้จ่าย", value: r.gross, share: 1 },
            { label: "หลังหักค่าใช้จ่าย", value: r.end, share: r.gross > 0 ? r.end / r.gross : 0 },
          ].map((row, i) => (
            <div key={row.label} className="flex flex-col gap-2">
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14px] text-ink-muted">{row.label}</span>
                <b className="font-logo text-[24px] leading-tight text-ink md:text-[28px]">{baht(row.value)}</b>
              </span>
              {/* one scale for both bars; on the second, the missing end is what the costs took (gold) */}
              <span aria-hidden="true" className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
                <span className="h-full rounded-full bg-ink/80 transition-[width] duration-slow" style={{ width: `${row.share * 100}%` }} />
                {i > 0 && <span className="h-full flex-1 rounded-full bg-gold" />}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 rounded-card border border-gold/30 bg-gold/[0.06] p-4 md:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold text-ink">ส่วนต่างมูลค่าจากค่าใช้จ่ายและผลของการทบต้น</span>
            <b className="font-logo text-[32px] font-extrabold leading-tight tracking-[-0.02em] text-gold-ink">{baht(r.feeCost)}</b>
          </div>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[14.5px]">
            <li className="flex flex-wrap justify-between gap-2 border-t border-gold/20 pt-2">
              <span className="text-ink-body">ค่าใช้จ่ายที่ถูกหักจริงตลอด {years} ปี</span>
              <b className="text-ink">{baht(b.paid)}</b>
            </li>
            <li className="flex flex-wrap justify-between gap-2">
              <span className="text-ink-body">ผลตอบแทนที่เสียไป เพราะเงินส่วนนั้นไม่ได้ทบต้นต่อ</span>
              <b className="text-ink">{baht(b.lostGrowth)}</b>
            </li>
          </ul>
        </div>
        <p className="m-0 text-[13px] text-ink-muted">
          สมมติผลตอบแทนและอัตราค่าใช้จ่ายคงที่ หักค่าใช้จ่ายปีละครั้ง ไม่รวมค่าซื้อขาย ภาษี และเงินลงทุนเพิ่ม ไม่ใช่การคาดการณ์ผลตอบแทน · คำนวณด้วยสูตรเดียวกับทั้งเว็บ ไม่ได้ให้ AI คิดตัวเลข
        </p>
      </section>
    </div>
  );
}
