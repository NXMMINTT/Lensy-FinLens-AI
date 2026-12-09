"use client";

import Link from "next/link";
import { EmptyState, LoadingState } from "../app/States";

import { thaiDate } from "@/lib/dataStatus";
import { changesSince, type WatchFund } from "@/lib/watchlist";

import { useWatchlist } from "./useWatchlist";

const FIELD: Record<string, string> = { asOf: "ข้อมูลอัปเดตเป็นฉบับใหม่", cost: "ต้นทุนต่อปีรวมเปลี่ยน", risk: "ระดับความเสี่ยงเปลี่ยน" };

/**
 * "วันนี้มีอะไรเปลี่ยนไป?": the funds followed in this browser, what changed in FinLens's data since
 * each was last seen (data date, total yearly cost, risk level), and links into the fund. News comes
 * from News Intelligence once a source is connected; nothing here is made up.
 */
export function WatchlistView({ funds }: { funds: WatchFund[] }) {
  const { items, ready, unfollow, markSeen } = useWatchlist();
  const byCode = new Map(funds.map((f) => [f.code, f]));
  const rows = items.map((i) => ({ item: i, fund: byCode.get(i.code) })).filter((r): r is { item: typeof r.item; fund: WatchFund } => Boolean(r.fund));
  const changed = rows.filter((r) => changesSince(r.item.seen, r.fund, thaiDate).length > 0);

  if (!ready) return <LoadingState text="กำลังโหลดรายการที่ติดตาม" />;
  if (rows.length === 0)
    return (
      <EmptyState
        title="ยังไม่ได้ติดตามกองไหน"
        text='เปิดหน้ากองทุนแล้วกด "ติดตามกองนี้" กองนั้นจะมาอยู่ที่นี่ และจะบอกเมื่อข้อมูลของกองเปลี่ยน'
        action={{ href: "/explain", label: "เลือกกองทุน" }}
      />
    );

  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 rounded-2xl bg-brand-soft px-4 py-3 font-semibold text-ink">
        {changed.length === 0 ? "ข้อมูลของกองที่ติดตามยังไม่เปลี่ยนตั้งแต่ครั้งล่าสุดที่ดู" : `มีการเปลี่ยนแปลงใน ${changed.map((r) => r.fund.code).join(", ")}`}
      </p>
      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
        {rows.map(({ item, fund }) => {
          const ch = changesSince(item.seen, fund, thaiDate);
          return (
            <li key={fund.code} className={`flex flex-col gap-2.5 rounded-2xl border bg-surface p-4 ${ch.length ? "border-gold/60" : "border-line"}`}>
              <div className="flex items-start justify-between gap-2">
                <Link href={`/funds/${encodeURIComponent(fund.code)}`} className="flex min-w-0 flex-col no-underline">
                  <b className="text-ink">{fund.code}</b>
                  <span className="line-clamp-2 text-[13.5px] text-ink-muted">{fund.nameTh}</span>
                </Link>
                <button type="button" onClick={() => unfollow(fund.code)} className="shrink-0 rounded-full px-2 py-1 text-[13px] text-ink-muted hover:bg-line-subtle hover:text-ink">
                  เลิกติดตาม
                </button>
              </div>
              <dl className="m-0 grid grid-cols-3 gap-2 text-[13px]">
                <div>
                  <dt className="text-ink-muted">ต้นทุน/ปี{fund.estimate ? " (ประมาณ)" : ""}</dt>
                  <dd className="m-0 font-bold text-ink">{fund.cost === null ? "—" : `${(fund.cost * 100).toFixed(2)}%`}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">ความเสี่ยง</dt>
                  <dd className="m-0 font-bold text-ink">{fund.risk === null ? "—" : `${fund.risk}/8`}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">ข้อมูล ณ</dt>
                  <dd className="m-0 font-bold text-ink">{fund.asOf ? thaiDate(fund.asOf) : "—"}</dd>
                </div>
              </dl>
              <span className="text-[12px] text-ink-muted">
                {fund.isSample ? "ข้อมูลตัวอย่าง ไม่ใช่กองทุนจริง" : fund.statusLabel}
              </span>
              {ch.length > 0 && (
                <div className="flex flex-col gap-1.5 rounded-xl bg-brand-tint p-3">
                  <ul className="m-0 flex flex-col gap-0.5 pl-4 text-[13.5px] text-ink-body">
                    {ch.map((c) => (
                      <li key={c.field}>
                        {FIELD[c.field]}: {c.from} → <b className="text-ink">{c.to}</b>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => markSeen(fund.code, { asOf: fund.asOf, cost: fund.cost, risk: fund.risk })}
                    className="self-start text-[13px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                  >
                    รับทราบแล้ว
                  </button>
                </div>
              )}
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13.5px]">
                <Link href={`/funds/${encodeURIComponent(fund.code)}#news`} className="font-semibold text-ink">
                  ข่าว
                </Link>
                <Link href={`/funds/${encodeURIComponent(fund.code)}#sources`} className="font-semibold text-ink">
                  ที่มา
                </Link>
                <Link href={`/chat?fund=${encodeURIComponent(fund.code)}`} className="font-semibold text-ink">
                  ถาม Lensy
                </Link>
              </span>
            </li>
          );
        })}
      </ul>
      {rows.length >= 2 && (
        <Link
          href={`/compare?funds=${encodeURIComponent(rows.slice(0, 4).map((r) => r.fund.code).join(","))}`}
          className="self-start font-bold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          เทียบกองที่ติดตาม →
        </Link>
      )}
    </div>
  );
}
