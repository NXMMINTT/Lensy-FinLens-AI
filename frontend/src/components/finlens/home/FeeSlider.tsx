"use client";

import { useState } from "react";

import { baht, pct } from "@/lib/money";
import { DEFAULT_ANNUAL_RETURN, MAX_YEARS, MIN_YEARS, trueCost } from "@/lib/trueCost";


/** Two hypothetical yearly costs (not real funds) to show how a small % becomes real baht. */
const COSTS = [0.01, 0.02] as const;

/** "Drag and see": 1% vs 2% a year, in baht, computed by lib/trueCost.ts. */
export function FeeSlider() {
  const [amount, setAmount] = useState(100_000);
  const [years, setYears] = useState(10);

  const rows = COSTS.map((annualCost) => ({
    annualCost,
    r: trueCost({ principal: amount, years, annualReturn: DEFAULT_ANNUAL_RETURN, frontEnd: 0, backEnd: 0, annualCost }),
  }));
  const max = Math.max(...rows.map((x) => x.r.feeCost), 1);
  // difference of the rounded figures, so it matches the two numbers on screen
  const diff = Math.round(rows[1].r.feeCost) - Math.round(rows[0].r.feeCost);

  return (
    <section id="try" aria-labelledby="slider-title" className="scroll-mt-20 px-5 py-20 md:px-6">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 panel rounded-card p-6 md:p-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-4">
          <span className="inline-flex items-center gap-3 text-[14px] font-semibold text-gold">
            ลองเลื่อนดู
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          </span>
          <h2 id="slider-title" className="m-0 text-[28px] font-bold leading-snug md:text-[32px]">
            ต่างกันแค่ 1%
            <br />
            แต่เป็นเงินเท่าไหร่?
          </h2>
          <p className="m-0 text-ink-muted">ค่าใช้จ่ายรายปีถูกหักทุกปี และทบไปเรื่อย ๆ ตัวเลขเล็ก ๆ จึงกลายเป็นเงินก้อนได้</p>
        </div>

        <div className="flex flex-col gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="flex justify-between">
              <span className="font-semibold">เงินลงทุน</span>
              <b className="font-logo text-ink">{amount.toLocaleString("th-TH")} บาท</b>
            </span>
            <input
              type="range"
              min={10_000}
              max={1_000_000}
              step={10_000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="range my-2 w-full"
              style={{ "--fill": `${((amount - 10_000) / (1_000_000 - 10_000)) * 100}%` } as React.CSSProperties}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="flex justify-between">
              <span className="font-semibold">ถือไว้</span>
              <b className="font-logo text-ink">{years} ปี</b>
            </span>
            <input
              type="range"
              min={MIN_YEARS}
              max={MAX_YEARS}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="range my-2 w-full"
              style={{ "--fill": `${((years - MIN_YEARS) / (MAX_YEARS - MIN_YEARS)) * 100}%` } as React.CSSProperties}
            />
          </label>

          <div className="flex flex-col gap-3" aria-live="polite">
            {rows.map(({ annualCost, r }, i) => (
              <div key={annualCost} className="flex flex-col gap-1">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-body">ค่าใช้จ่าย {pct(annualCost, 0)} ต่อปี เสียไป</span>
                  <b className="font-logo">{baht(r.feeCost)}</b>
                </div>
                <div className="h-1.5 rounded-full bg-cloud/10">
                  <div
                    className={`h-full rounded-full transition-[width] duration-slow ${i === 0 ? "bg-cloud/35" : "bg-cloud/85"}`}
                    style={{ width: `${(r.feeCost / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-cloud/10 pt-4">
            <span className="font-semibold text-gold">ส่วนต่าง</span>
            <span className="font-logo text-[32px] font-extrabold leading-none tracking-[-0.02em] text-ink">{baht(diff)}</span>
          </div>
          <p className="m-0 text-[13px] text-ink-muted">
            ตัวอย่างสมมติ ไม่ใช่ข้อมูลกองทุนจริง · สมมติผลตอบแทน {pct(DEFAULT_ANNUAL_RETURN, 0)} ต่อปีก่อนหักค่าใช้จ่าย ไม่ใช่การคาดการณ์ ·
            คำนวณด้วยสูตร ไม่ได้ให้ AI คิดตัวเลข
          </p>
        </div>
      </div>
    </section>
  );
}
