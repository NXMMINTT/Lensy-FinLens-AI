import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { EmptyState } from "@/components/finlens/app/States";
import { stockLinks } from "@/lib/fundLinks";
import { MARKET_NOT_CONNECTED, stockProfiles } from "@/lib/stocks";

export const metadata: Metadata = {
  title: "สำรวจตลาดหุ้น | FinLens AI",
  description: "รายชื่อบริษัทและกลุ่มอุตสาหกรรม ยังไม่ได้เชื่อมข้อมูลตลาด จึงยังไม่แสดงราคาหรือตัวเลขตลาด",
};

/**
 * Stock market explorer (brief V2 sitemap 01, prototype). No market data source yet: the page lists
 * companies by industry and shows no price or market figure at all.
 */
export default function StocksPage() {
  const stocks = stockProfiles();
  const industries = [...new Set(stocks.map((s) => s.industry))];

  return (
    <AppShell>
      <PageHeader label="สำรวจตลาดหุ้น" title="หุ้นไทย" mark="ตามกลุ่มอุตสาหกรรม" text="ดูรายชื่อบริษัทและกลุ่มอุตสาหกรรม แล้วเปิดหน้าหุ้นแต่ละตัวได้ ราคาและตัวเลขตลาดจะแสดงเมื่อเชื่อมแหล่งข้อมูลที่มีสิทธิเผยแพร่แล้ว" pose="chart" />

      <p role="status" className="m-0 rounded-2xl border border-gold/40 bg-gold-soft px-4 py-3 text-[15px] font-semibold text-gold-ink">
        {MARKET_NOT_CONNECTED} · หน้านี้ยังไม่แสดงราคา มูลค่าตลาด หรือตัวเลขใด ๆ ของหุ้น
      </p>

      {stocks.length === 0 ? (
        <EmptyState title="ยังไม่มีรายชื่อหุ้นในระบบ" text={MARKET_NOT_CONNECTED} pose="chart" />
      ) : (
        industries.map((ind) => (
          <section key={ind} aria-labelledby={`ind-${ind}`} className="flex flex-col gap-2">
            <h2 id={`ind-${ind}`} className="m-0 text-[20px] font-bold">
              {ind}
            </h2>
            <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {stocks
                .filter((s) => s.industry === ind)
                .map((s) => (
                  <li key={s.symbol}>
                    <Link
                      href={stockLinks.page(s.symbol)}
                      className="flex min-h-[64px] flex-col justify-center rounded-2xl border border-line bg-surface px-4 py-3 text-ink no-underline hover:border-brand"
                    >
                      <b>{s.symbol}</b>
                      <span className="text-[13.5px] text-ink-muted">{s.companyName}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))
      )}
    </AppShell>
  );
}
