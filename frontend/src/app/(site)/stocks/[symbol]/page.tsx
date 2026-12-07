import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { AppShell } from "@/components/finlens/app/AppShell";
import { StatusBadge } from "@/components/finlens/app/StatusBadge";
import { FundTabs } from "@/components/finlens/fund/FundTabs";
import { Card } from "@/components/finlens/app/ui";
import { getVerifiedFunds } from "@/lib/funds";
import { newsAbout, newsHref } from "@/lib/news";
import { MARKET_NOT_CONNECTED, stockProfile, stockProfiles } from "@/lib/stocks";

type Props = { params: Promise<{ symbol: string }> };

export function generateStaticParams() {
  return stockProfiles().map((s) => ({ symbol: s.symbol }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = stockProfile(decodeURIComponent((await params).symbol));
  return { title: s ? `${s.symbol} ${s.companyName} | FinLens AI` : "ไม่พบหุ้น | FinLens AI" };
}

function Pending({ children }: { children: React.ReactNode }) {
  return <p className="m-0 rounded-xl bg-line-subtle px-4 py-3 text-[14.5px] text-ink-muted">{children}</p>;
}

/**
 * Stock OneView (brief V2 §4, prototype): the brief's focus is price, news and indicators, then
 * evidence and risk. None of those has a source yet, so each tab says what is missing instead of a
 * number. Only the company name, industry and sector are shown.
 */
export default async function StockPage({ params }: Props) {
  const s = stockProfile(decodeURIComponent((await params).symbol));
  if (!s) notFound();
  const ask = `/chat?q=${encodeURIComponent(`หุ้น ${s.symbol} ทำธุรกิจอะไร`)}`;
  const news = newsAbout({ kind: "stock", id: s.symbol }, { funds: getVerifiedFunds().map((f) => f.code), stocks: stockProfiles().map((x) => x.symbol) });

  return (
    <AppShell>
      <nav aria-label="ตำแหน่งของหน้า" className="text-[14px] text-ink-muted">
        <Link href="/stocks" className="text-ink-muted">
          สำรวจตลาดหุ้น
        </Link>{" "}
        / {s.symbol}
      </nav>

      <header className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5 md:p-7">
        <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Stock OneView</span>
        <StatusBadge className="self-start" />
        <h1 className="m-0 text-[28px] font-bold leading-tight md:text-[36px]">
          {s.symbol} <span className="block text-[18px] font-semibold text-ink-body md:text-[20px]">{s.companyName}</span>
        </h1>
        <p className="m-0 text-[15px] text-ink-muted">
          กลุ่มอุตสาหกรรม {s.industry} · หมวดธุรกิจ {s.sector}
        </p>
        <Link href={ask} className="mt-2 inline-flex min-h-[44px] items-center self-start rounded-full bg-brand px-5 font-bold text-white no-underline hover:bg-brand-dark">
          ถามน้อง Lensy เรื่องหุ้นนี้
        </Link>
      </header>

      <dl className="m-0 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
        {["ราคาล่าสุด", "วันที่ของข้อมูล", "Indicator"].map((k) => (
          <div key={k} className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-3 md:p-4">
            <dt className="text-[13px] text-ink-muted">{k}</dt>
            <dd className="m-0 text-[14px] text-ink-faint">{MARKET_NOT_CONNECTED}</dd>
          </div>
        ))}
      </dl>

      <FundTabs
        tabs={[
          {
            id: "overview",
            label: "ภาพรวม",
            content: (
              <Card>
                <h2 className="m-0 text-[20px] font-bold">ราคาและกราฟ</h2>
                <div className="mt-3">
                  <Pending>{MARKET_NOT_CONNECTED} · ราคา กราฟ และข้อมูลบริษัทจะแสดงพร้อมวันที่และแหล่งที่มา เมื่อเชื่อมแหล่งข้อมูลที่มีสิทธิเผยแพร่แล้ว</Pending>
                </div>
              </Card>
            ),
          },
          {
            id: "news",
            label: "ข่าว",
            content: (
              <Card>
                <h2 className="m-0 text-[20px] font-bold">ข่าวของ {s.symbol}</h2>
                <div className="mt-3">
                  {news.length > 0 ? (
                    <ul className="m-0 flex flex-col gap-1.5 pl-5">
                      {news.map((n) => (
                        <li key={n.id}>
                          <Link href={newsHref(n.id)} className="font-semibold text-brand">
                            {n.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Pending>
                      ยังไม่ได้เชื่อมแหล่งข่าว ·{" "}
                      <Link href="/news" className="font-semibold text-brand">
                        ไปหน้าข่าว
                      </Link>
                    </Pending>
                  )}
                </div>
              </Card>
            ),
          },
          {
            id: "indicator",
            label: "Indicator",
            content: (
              <Card>
                <h2 className="m-0 text-[20px] font-bold">Indicator</h2>
                <div className="mt-3">
                  <Pending>
                    ยังไม่มี Indicator ที่เปิดใช้กับหุ้นนี้ ·{" "}
                    <Link href="/indicators" className="font-semibold text-brand">
                      ดู Indicator Store
                    </Link>
                  </Pending>
                </div>
              </Card>
            ),
          },
          {
            id: "evidence",
            label: "หลักฐานและความเสี่ยง",
            content: (
              <Card>
                <h2 className="m-0 text-[20px] font-bold">ที่มาของข้อมูลในหน้านี้</h2>
                <ul className="m-0 mt-2 flex flex-col gap-1.5 pl-5 text-[14.5px] text-ink-body">
                  <li>ชื่อบริษัท กลุ่มอุตสาหกรรม และหมวดธุรกิจ: รายชื่อที่ทีมรวบรวมไว้</li>
                  <li>ราคาและตัวเลขตลาด: {MARKET_NOT_CONNECTED} หน้านี้จึงไม่แสดงตัวเลขใด ๆ</li>
                  <li>
                    การใช้ข้อมูลตลาด: ดูหมวด{" "}
                    <Link href="/trust/data-licensing" className="font-semibold text-brand">
                      สิทธิการใช้ข้อมูล (Data Licensing)
                    </Link>
                  </li>
                </ul>
                <p className="m-0 mt-3 text-[14px] text-ink-muted">หุ้นมีความเสี่ยงจากราคาที่ขึ้นลงได้มาก และอาจได้เงินคืนน้อยกว่าเงินลงทุน หน้านี้ไม่ได้แนะนำให้ซื้อหรือขายหุ้นตัวใด</p>
              </Card>
            ),
          },
        ]}
      />
      <CommunityEntry roomId="market-room" title="พูดคุยกับนักลงทุนใน Market Room" text="แลกเปลี่ยนวิธีอ่านข้อมูลหุ้นกับสมาชิก ไม่ใช่ห้องส่งสัญญาณซื้อขาย" />
    </AppShell>
  );
}
