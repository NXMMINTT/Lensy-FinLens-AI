"use client";

import Link from "next/link";
import { useState } from "react";

import { thaiDate } from "@/lib/dataStatus";

export type ProRow = {
  code: string;
  nameTh: string;
  type: string | null;
  /** % as written in the document */
  terPct: number | null;
  /** total yearly cost as a rate */
  cost: number | null;
  estimate: boolean;
  risk: number | null;
  asOf: string | null;
  statusLabel: string;
  isSample: boolean;
};

/**
 * Research Watchlist (brief 09): every fund in FinLens with TER, total yearly cost and risk, filtered
 * by name/code and risk level. Sorting is by code only: the desk shows data, it never ranks funds.
 */
export function ResearchWatchlist({ rows, exportSlot }: { rows: ProRow[]; exportSlot: React.ReactNode }) {
  const [q, setQ] = useState("");
  const [risk, setRisk] = useState<number | "all">("all");
  const want = q.trim().toLowerCase();
  const shown = rows.filter((r) => (risk === "all" || r.risk === risk) && (!want || `${r.code} ${r.nameTh} ${r.type ?? ""}`.toLowerCase().includes(want)));
  const levels = [...new Set(rows.map((r) => r.risk).filter((x): x is number => x !== null))].sort((a, b) => a - b);

  return (
    <section aria-labelledby="rw-title" className="flex flex-col gap-4 rounded-card border border-gold/40 bg-surface p-4 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-gold">Fund Cost Analytics</span>
          <h2 id="rw-title" className="m-0 text-[22px] font-bold">
            Research Watchlist
          </h2>
        </div>
        {exportSlot}
      </div>
      <div className="flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="rw-q">
          ค้นหากอง
        </label>
        <input
          id="rw-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="รหัส ชื่อ หรือประเภทกอง"
          className="min-h-[44px] min-w-[220px] flex-1 rounded-full border border-line bg-surface px-4 text-[15px] text-ink focus:border-gold"
        />
        <label className="sr-only" htmlFor="rw-risk">
          ระดับความเสี่ยง
        </label>
        <select
          id="rw-risk"
          value={risk}
          onChange={(e) => setRisk(e.target.value === "all" ? "all" : Number(e.target.value))}
          className="min-h-[44px] rounded-full border border-line bg-surface px-4 text-[15px] text-ink"
        >
          <option value="all">ความเสี่ยงทุกระดับ</option>
          {levels.map((l) => (
            <option key={l} value={l}>
              ความเสี่ยง {l}/8
            </option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 font-semibold">Fund</th>
              <th className="p-3 font-semibold">TER</th>
              <th className="p-3 font-semibold">ต้นทุนต่อปีรวม</th>
              <th className="p-3 font-semibold">Risk</th>
              <th className="p-3 font-semibold">ข้อมูล ณ / สถานะ</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.code} className="border-b border-line-subtle">
                <td className="p-3">
                  <Link href={`/funds/${encodeURIComponent(r.code)}`} className="font-bold text-ink no-underline hover:underline hover:decoration-ink/30 hover:underline-offset-4">
                    {r.code}
                  </Link>
                  <span className="block text-[12.5px] text-ink-muted">
                    {r.nameTh}
                    {r.isSample && " (ข้อมูลตัวอย่าง)"}
                  </span>
                </td>
                <td className="p-3 font-semibold">{r.terPct === null ? <span className="text-ink-faint">—</span> : `${r.terPct}%`}</td>
                <td className="p-3 font-semibold">
                  {r.cost === null ? <span className="text-ink-faint">—</span> : `${(r.cost * 100).toFixed(2)}%`}
                  {r.estimate && <span className="block text-[11.5px] font-normal text-ink-muted">ประมาณ</span>}
                </td>
                <td className="p-3 font-semibold">{r.risk === null ? <span className="text-ink-faint">—</span> : `${r.risk}/8`}</td>
                <td className="p-3 text-[13px] text-ink-muted">
                  {r.asOf ? thaiDate(r.asOf) : "—"}
                  <span className="block">{r.statusLabel}</span>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-ink-muted">
                  ไม่พบกองที่ตรงกับตัวกรอง
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="m-0 text-[13px] text-ink-muted">— = ไม่พบในเอกสาร · เรียงตามรหัสกอง ไม่ได้จัดอันดับ · ต้นทุนต่อปีรวม = TER + ค่าใช้จ่ายกองทุนหลัก − เงินคืน (ถ้ามี)</p>
    </section>
  );
}
