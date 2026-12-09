import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DataStatusBadge } from "@/components/finlens/app/DataStatusBadge";
import { FundTabs } from "@/components/finlens/fund/FundTabs";
import { NavValue } from "@/components/finlens/fund/NavValue";
import { GlossaryTip } from "@/components/finlens/learn/GlossaryTip";
import { WatchButton } from "@/components/finlens/watchlist/WatchButton";
import { CommunityCard } from "@/components/finlens/CommunityCard";
import { FundReferralCard } from "@/components/finlens/FundReferralCard";
import { AppShell } from "@/components/finlens/app/AppShell";
import { Card, RiskBadge, RiskMeter } from "@/components/finlens/app/ui";
import { Icon } from "@/components/finlens/Icon";
import { RefCardGrid } from "@/components/finlens/reference/RefCard";
import { SampleBadge } from "@/components/finlens/SampleBadge";
import { toCompareFund } from "@/lib/compare";
import { fundDataStatus, thaiDate } from "@/lib/dataStatus";
import { ESTIMATE_NOTE, MASTER_COST_NOTE, NOT_FOUND, NOT_IN_DOCS, REBATE_LABEL, totalCostLabel } from "@/lib/disclaimer";
import { SOURCE_LABEL, sourceRef } from "@/lib/sources";
import { fundLinks } from "@/lib/fundLinks";
import { factsheetUrl, getFund, getVerifiedFunds } from "@/lib/funds";
import { baht, docPct, pct } from "@/lib/money";
import { REFERENCE_ACCESSED, referenceForFund, toRefCard } from "@/lib/reference";
import { navText } from "@/lib/nav";
import { riskAlerts, RISK_TOPIC_LABEL } from "@/lib/riskRules";
import { pctToRate, type ReturnPeriod, type Sourced } from "@/lib/schema";

import { StatusBadge } from "@/components/finlens/app/StatusBadge";
type Props = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return getVerifiedFunds().map((f) => ({ code: f.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = getFund(decodeURIComponent((await params).code));
  return { title: f ? `${f.nameTh.value ?? f.code} | FinLens AI` : "ไม่พบกองทุน | FinLens AI" };
}

const PERIOD_LABEL: Record<ReturnPeriod, string> = {
  ytd: "ตั้งแต่ต้นปี",
  "3m": "3 เดือน",
  "6m": "6 เดือน",
  "1y": "1 ปี",
  "3y": "3 ปี (ต่อปี)",
  "5y": "5 ปี (ต่อปี)",
  "10y": "10 ปี (ต่อปี)",
  sinceInception: "ตั้งแต่จัดตั้ง",
};

function Value<T>({ s, render, empty = NOT_IN_DOCS }: { s: Sourced<T>; render: (v: T) => React.ReactNode; empty?: string }) {
  if (s.value === null) return <span className="text-[14px] text-ink-muted">{empty}</span>;
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <b className="text-ink">{render(s.value)}</b>
    </span>
  );
}

/** One line of "which page each key figure came from": the value as text, with its source. */
function pageRow<T>(k: string, s: Sourced<T>, show: (v: T) => string): { k: string; s: Sourced<T>; text: string } {
  return { k, s, text: s.value === null ? "" : show(s.value) };
}

const SEGMENT_COLORS = ["bg-brand", "bg-sun", "bg-sky-deep"];

export default async function FundPage({ params }: Props) {
  const f = getFund(decodeURIComponent((await params).code));
  if (!f) notFound();

  const c = toCompareFund(f);
  const asOf = fundDataStatus(f).asOf;
  const alerts = riskAlerts(f);
  const name = f.nameTh.value ?? f.code;
  const total = c.annualCostRate;
  const master = f.fees.masterFundExpense;
  const addMaster = master.value !== null && f.fees.terIncludesMasterFund.value !== true;
  const yearly = [
    { label: "ค่าใช้จ่ายรวมของกองนี้ (TER)", s: f.fees.ter, include: true },
    { label: "ค่าใช้จ่ายของกองทุนหลัก", s: master, include: addMaster },
  ].filter((x) => x.s.value !== null && x.include);
  // the bar splits the layers before the rebate; the rebate is shown as its own minus line
  const gross = yearly.reduce((sum, y) => sum + pctToRate(y.s.value!), 0);
  const rebate = f.fees.rebate;
  const related = referenceForFund(f);
  const otherCode = getVerifiedFunds().find((x) => x.code !== f.code)?.code;

  return (
    <AppShell sampleNote={f.meta.isSample}>
      <nav aria-label="breadcrumb" className="text-[14px] text-ink-muted">
        <Link href="/explain" className="text-ink-muted no-underline hover:text-ink">
          ดูทีละกอง
        </Link>{" "}
        / <span className="text-ink-body">{f.code}</span>
      </nav>

      {/* header: Fund OneView */}
      <header className="flex flex-wrap items-start justify-between gap-5 rounded-2xl border border-line bg-surface p-5 md:p-7">
        <div className="flex min-w-0 max-w-[700px] flex-col gap-2">
          <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">Fund OneView</span>
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
            <span className="font-semibold">{f.code}</span>
            {f.isFeeder.value && <span className="rounded-md bg-sky px-1.5 py-0.5 text-[13px] font-semibold text-ink-body">Feeder Fund</span>}
            {f.meta.isSample && <SampleBadge />}
          </div>
          <StatusBadge className="self-start" />
          <h1 className="m-0 text-[28px] font-bold leading-tight md:text-[36px]">{name}</h1>
          <p className="m-0 text-ink-body">{[f.amc.value, f.type.value].filter(Boolean).join(" · ")}</p>
          {f.masterFundName.value && (
            <div className="m-0 flex flex-wrap items-center gap-2 text-[16px] text-ink-body">
              กองทุนหลัก: <b>{f.masterFundName.value}</b>
            </div>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-ink-muted">ระดับความเสี่ยง</span>
              {f.riskLevel.value !== null ? <RiskMeter level={f.riskLevel.value} /> : <span className="text-ink-muted">{NOT_FOUND}</span>}
            </span>
          </div>
          {asOf && <p className="m-0 mt-1 text-[13px] text-ink-muted">ข้อมูล ณ {thaiDate(asOf.value)}</p>}
        </div>
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
          <WatchButton code={f.code} seen={{ asOf: f.asOfDate.value, cost: total, risk: f.riskLevel.value }} />
          <Link
            href={fundLinks.ask([f.code])}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand px-5 font-bold text-white no-underline hover:bg-brand-dark"
          >
            ถามน้อง Lensy เรื่องกองนี้
          </Link>
          <Link
            href={fundLinks.compare([f.code, otherCode].filter((c): c is string => Boolean(c)))}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line px-5 font-semibold text-ink no-underline transition duration-base hover:border-ink/40"
          >
            เทียบค่าธรรมเนียมกับกองอื่น
          </Link>
        </div>
      </header>

      {/* the three numbers people look for first */}
      <dl className="m-0 grid grid-cols-3 gap-2 md:gap-4">
        <div className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-3 md:p-4">
          <dt className="flex items-center gap-1 text-[12.5px] text-ink-muted md:text-[13.5px]">
            NAV <GlossaryTip id="nav" />
          </dt>
          <dd className="m-0">
            <NavValue nav={f.nav} navDate={f.navDate} size="lg" />
          </dd>
        </div>
        <div className="flex flex-col gap-1 rounded-card border border-line bg-surface p-3 md:p-4">
          <dt className="flex items-center gap-1 text-[12.5px] text-ink-muted md:text-[13.5px]">
            ค่าใช้จ่าย/ปี{c.costIsEstimate ? " (ประมาณ)" : ""} <GlossaryTip id="ter" />
          </dt>
          <dd className="m-0 font-logo text-[22px] font-bold leading-none text-ink md:text-[30px]">
            {total === null ? <span className="text-[14px] font-normal text-ink-muted">{NOT_FOUND}</span> : pct(total)}
          </dd>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-3 md:p-4">
          <dt className="flex items-center gap-1 text-[12.5px] text-ink-muted md:text-[13.5px]">
            ความเสี่ยง <GlossaryTip id="risk-level" />
          </dt>
          <dd className="m-0 font-heading text-[22px] font-bold leading-none text-ink md:text-[30px]">
            {f.riskLevel.value !== null ? `${f.riskLevel.value}/8` : <span className="text-[14px] font-normal text-ink-muted">{NOT_FOUND}</span>}
          </dd>
        </div>
      </dl>

      <FundTabs
        aliases={{ returns: "overview", redemption: "overview", reference: "overview" }}
        tabs={[
          {
            id: "overview",
            label: "ภาพรวม",
            content: (
              <>
                <Card>
                  <h2 className="m-0 text-[20px] font-bold">สรุปกองนี้</h2>
                  <ul className="m-0 mt-3 flex flex-col gap-2 pl-5 text-[15px] text-ink-body">
                    <li>
                      ประเภท: <b className="text-ink">{f.type.value ?? NOT_FOUND}</b>
                      {f.isFeeder.value && (
                        <>
                          {" "}
                          · ลงทุนผ่านกองทุนหลัก
                          {f.masterFundName.value ? (
                            <>
                              {" "}
                              <b className="text-ink">{f.masterFundName.value}</b>
                            </>
                          ) : null}
                        </>
                      )}
                    </li>
                    <li>
                      นโยบายการลงทุน: {f.policy.value ? <b className="text-ink">{f.policy.value}</b> : <span className="text-ink-muted">{NOT_IN_DOCS}</span>}
                    </li>
                    <li>
                      ตัวชี้วัด (Benchmark): {f.benchmarkName.value ? <b className="text-ink">{f.benchmarkName.value}</b> : <span className="text-ink-muted">{NOT_IN_DOCS}</span>}
                    </li>
                    <li>
                      {totalCostLabel(c.costIsEstimate)}: <b className="text-ink">{total === null ? NOT_FOUND : pct(total)}</b>
                      {total !== null && (
                        <>
                          {" "}
                          · ทุก ๆ 100,000 บาท ราว <b className="text-ink">{baht(100_000 * total)}</b> ต่อปี
                        </>
                      )}
                    </li>
                    <li>
                      ความเสี่ยงที่ควรรู้: <b className="text-ink">{alerts.length === 0 ? "ไม่พบข้อมูลที่เข้าเกณฑ์แจ้งเตือน" : alerts.map((a) => a.title).join(" · ")}</b>
                    </li>
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2 text-[14.5px]">
                    <a href="#fees" className="rounded-full border border-line px-3.5 py-1.5 font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink">
                      ค่าธรรมเนียมทุกชั้น →
                    </a>
                    <a href="#risks" className="rounded-full border border-line px-3.5 py-1.5 font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink">
                      ความเสี่ยง →
                    </a>
                    <Link
                      href={fundLinks.calculator([f.code])}
                      className="rounded-full border border-line px-3.5 py-1.5 font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink"
                    >
                      คำนวณเป็นบาท →
                    </Link>
                  </div>
                </Card>
                <Card id="returns">
                  <h2 className="m-0 text-[20px] font-bold">ผลตอบแทนย้อนหลังตามที่เอกสารระบุ</h2>
                  <p className="m-0 mt-1 text-[14px] text-ink-muted">ผลการดำเนินงานในอดีตไม่ได้เป็นสิ่งยืนยันผลการดำเนินงานในอนาคต ใช้ดูอย่างเดียว ไม่ได้ใช้คำนวณหรือคาดการณ์</p>
                  <p className="m-0 mt-1 text-[14px] text-ink-body">
                    ตัวชี้วัด: {f.benchmarkName.value ? <b className="text-ink">{f.benchmarkName.value}</b> : <span className="text-ink-muted">{NOT_IN_DOCS}</span>}
                  </p>
                  {f.pastReturns.length === 0 ? (
                    <p className="m-0 mt-3 text-ink-body">{NOT_FOUND}</p>
                  ) : (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full min-w-[460px] border-collapse text-left text-[14.5px]">
                        <thead>
                          <tr className="border-b border-line text-ink-muted">
                            <th className="p-2.5 font-semibold">ช่วงเวลา</th>
                            <th className="p-2.5 font-semibold">กองทุน</th>
                            <th className="p-2.5 font-semibold">ตัวชี้วัด</th>
                          </tr>
                        </thead>
                        <tbody>
                          {f.pastReturns.map((r) => (
                            <tr key={r.period} className="border-b border-line-subtle last:border-0">
                              <td className="p-2.5 text-ink-body">{PERIOD_LABEL[r.period]}</td>
                              <td className="p-2.5">
                                <Value s={r.fund} render={(v) => docPct(v)} />
                              </td>
                              <td className="p-2.5">
                                <Value s={r.benchmark} render={(v) => docPct(v)} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>
                <Card id="redemption">
                  <h2 className="m-0 text-[20px] font-bold">การขายคืน</h2>
                  <dl className="m-0 mt-2 flex flex-col">
                    {[
                      { k: "วันที่ขายคืนได้", v: <Value s={f.redemption.frequency} render={(v) => v} /> },
                      { k: "ได้รับเงินหลังขาย", v: <Value s={f.redemption.settlementDays} render={(v) => `${v} วันทำการ (T+${v})`} /> },
                      { k: "เงื่อนไข / ระยะห้ามขาย", v: <Value s={f.redemption.lockUp} render={(v) => v} /> },
                    ].map((row) => (
                      <div key={row.k} className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle py-2.5 last:border-0">
                        <dt className="text-[14.5px] text-ink-body">{row.k}</dt>
                        <dd className="m-0">{row.v}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
                {related.length > 0 && (
                  <Card id="reference">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">ข้อมูลอ้างอิง</span>
                        <h2 className="m-0 text-[20px] font-bold">เรื่องที่เกี่ยวกับกองนี้</h2>
                      </div>
                      <Link href="/explain" className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                        ดูทั้ง 10 หมวด →
                      </Link>
                    </div>
                    <p className="m-0 mt-1 text-[14px] text-ink-muted">
                      เลือกตามประเภทของกอง ข้อมูลทั่วไปจากผลค้นหาเมื่อ {REFERENCE_ACCESSED} ยังไม่ได้ตรวจทีละหน้าเหมือนตัวเลขของกองด้านบน ดูป้ายสถานะและกดลิงก์ตรวจซ้ำก่อนใช้
                    </p>
                    <div className="mt-4">
                      <RefCardGrid items={related.map(toRefCard)} />
                    </div>
                  </Card>
                )}
              </>
            ),
          },
          {
            id: "fees",
            label: "ค่าธรรมเนียม",
            content: (
              <>
                <Card id="fees">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">Hidden Fee Detector</span>
                      <h2 className="m-0 text-[22px] font-bold">ค่าใช้จ่ายทุกชั้น</h2>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-brand-tint p-4">
                    <div className="text-[14px] text-ink-muted">{totalCostLabel(c.costIsEstimate)}</div>
                    {total === null ? (
                      <p className="m-0 text-ink-body">{NOT_FOUND} (ค่าใช้จ่ายรวมของกอง) จึงรวมไม่ได้</p>
                    ) : (
                      <>
                        <div className="font-logo text-[44px] font-extrabold leading-none tracking-[-0.02em] text-ink">{pct(total)}</div>
                        <div className="mt-3 flex h-4 gap-[2px] overflow-hidden rounded-full" role="img" aria-label={yearly.map((y) => `${y.label} ${y.s.value}%`).join(", ")}>
                          {yearly.map((y, i) => (
                            <span
                              key={y.label}
                              className={`${SEGMENT_COLORS[i]} first:rounded-l-full last:rounded-r-full`}
                              style={{ width: `${(pctToRate(y.s.value!) / gross) * 100}%` }}
                            />
                          ))}
                        </div>
                        <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0 text-[14.5px]">
                          {yearly.map((y, i) => (
                            <li key={y.label} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <i className={`inline-block h-2.5 w-2.5 rounded-full ${SEGMENT_COLORS[i]}`} aria-hidden="true" />
                              {y.label} <b>{docPct(y.s.value!)}</b>
                            </li>
                          ))}
                          {rebate.value !== null && (
                            <li className="flex flex-wrap items-center gap-x-2 gap-y-1">
                              <i className="inline-block h-2.5 w-2.5 rounded-full border border-line" aria-hidden="true" />
                              {REBATE_LABEL} <b>-{docPct(rebate.value)}</b>
                            </li>
                          )}
                        </ul>
                        <p className="m-0 mt-3 text-[14px] text-ink-body">
                          ทุก ๆ 100,000 บาท เสียค่าใช้จ่ายรายปีราว <b className="text-ink">{baht(100_000 * total)}</b> ต่อปี
                          <span className="text-ink-muted"> (คิดจากเงินต้น ไม่รวมผลตอบแทน คำนวณด้วยสูตร)</span>
                        </p>
                      </>
                    )}
                  </div>

                  {master.value !== null && master.source === "prospectus" && (
                    <p className="m-0 mt-3 rounded-xl bg-sun-soft px-3 py-2 text-[14px] text-sun-ink">
                      <b>
                        <Icon name="warn" className="mr-1" />
                        {MASTER_COST_NOTE}
                      </b>{" "}
                      ถ้าดูแค่ Factsheet จะเห็นค่าใช้จ่ายไม่ครบ
                    </p>
                  )}
                  {master.value !== null && master.source === "master" && (
                    <p className="m-0 mt-3 rounded-xl bg-sun-soft px-3 py-2 text-[14px] text-sun-ink">
                      <b>
                        <Icon name="warn" className="mr-1" />
                        {MASTER_COST_NOTE}
                      </b>{" "}
                      ถ้าดูแค่ Factsheet จะเห็นค่าใช้จ่ายไม่ครบ
                    </p>
                  )}
                  {c.costIsEstimate && <p className="m-0 mt-2 text-[13.5px] text-ink-muted">{ESTIMATE_NOTE}</p>}

                  <h3 className="m-0 mt-5 text-[16px] font-bold">ค่าธรรมเนียมทุกรายการ</h3>
                  <ul className="m-0 mt-2 flex list-none flex-col p-0">
                    {c.layers.map((l) => (
                      <li key={l.key} className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle py-2.5 last:border-0">
                        <span className="text-[14.5px] text-ink-body">
                          {l.label} <span className="text-[12px] text-ink-faint">({l.unit})</span>
                        </span>
                        <Value s={l.item} render={(v) => `${l.sign === -1 ? "-" : ""}${docPct(v)}`} empty={l.emptyText} />
                      </li>
                    ))}
                  </ul>
                  <Link href={fundLinks.calculator([f.code])} className="mt-3 inline-block font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                    ดูเป็นเงินบาทตามจำนวนปี →
                  </Link>
            <Link href={fundLinks.feeXRay(f.code)} className="mt-3 ml-4 inline-block font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              ลองปรับสมมติฐานเอง (Fee X-Ray) →
            </Link>
                </Card>
              </>
            ),
          },
          {
            id: "risks",
            label: "ความเสี่ยง",
            content: (
              <>
                <Card>
                  <h2 className="m-0 text-[20px] font-bold">ระดับความเสี่ยง</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    {f.riskLevel.value !== null ? <RiskMeter level={f.riskLevel.value} /> : <span className="text-ink-muted">{NOT_FOUND}</span>}
                    <GlossaryTip id="risk-level" />
                  </div>
                  <p className="m-0 mt-2 text-[14px] text-ink-muted">ระดับ 1 (ต่ำ) ถึง 8 (สูง) ตามที่กองระบุในเอกสาร ใช้ดูความผันผวนโดยรวม ไม่ได้บอกว่ากองดีหรือไม่ดี</p>
                </Card>
                <Card id="risks">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">Risk Alert</span>
                      <h2 className="m-0 text-[22px] font-bold">ความเสี่ยงที่อาจถูกมองข้าม</h2>
                    </div>
                  </div>
                  {alerts.length === 0 ? (
                    <p className="m-0 mt-3 text-ink-body">ไม่พบข้อมูลที่เข้าเกณฑ์แจ้งเตือนในเอกสาร</p>
                  ) : (
                    <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0">
                      {alerts.map((a) => (
                        <li key={a.id} className="flex flex-col gap-1.5 rounded-2xl border border-line p-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <RiskBadge level={a.level} />
                            <span className="text-[13px] font-semibold text-ink-muted">{RISK_TOPIC_LABEL[a.topic]}</span>
                          </div>
                          <b className="text-[16px] text-ink">{a.title}</b>
                          <span className="text-[14.5px] text-ink-body">{a.detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="m-0 mt-3 text-[13px] text-ink-muted">ป้ายระดับมาจากกฎที่ตั้งไว้ล่วงหน้า ไม่ได้ให้ AI ตัดสิน และไม่ได้บอกว่ากองดีหรือไม่ดี</p>
                </Card>
              </>
            ),
          },
          {
            id: "news",
            label: "ข่าว",
            content: (
              <>
                <Card>
                  <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">News Intelligence</span>
                  <h2 className="m-0 text-[20px] font-bold">ข่าวและการเปลี่ยนแปลงของกองนี้</h2>
                  <p className="m-0 mt-2 text-ink-body">ยังไม่ได้เชื่อมแหล่งข่าว จึงยังไม่มีข่าวของกองนี้ ข่าวที่จะแสดงต้องมีแหล่งที่มา เวลาเผยแพร่ และสิทธิการใช้งาน</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      href={fundLinks.news(f.code)}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 font-semibold text-ink no-underline transition duration-base hover:border-ink/40"
                    >
                      ไปหน้าข่าว
                    </Link>
                    {factsheetUrl(f) && (
                      <a
                        href={factsheetUrl(f)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 font-semibold text-ink no-underline transition duration-base hover:border-ink/40"
                      >
                        ตรวจสอบ Factsheet ฉบับล่าสุด ↗
                      </a>
                    )}
                  </div>
                </Card>
              </>
            ),
          },
          {
            id: "sources",
            label: "ที่มา",
            content: (
              <>
                <Card>
                  <span className="text-[13px] font-bold uppercase tracking-wider text-gold-ink">FinLens X-Ray</span>
                  <h2 className="m-0 text-[20px] font-bold">ตรวจสอบข้อมูล</h2>
                  <dl className="m-0 mt-3 flex flex-col">
                    <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
                      <dt className="text-[14.5px] text-ink-body">แหล่งข้อมูล</dt>
                      <dd className="m-0 text-right font-semibold text-ink">
                        {f.meta.isSample ? "ข้อมูลตัวอย่าง (สร้างขึ้นเพื่อสาธิต)" : (f.meta.dataSource ?? [...new Set(f.meta.sourceFiles.map((s) => SOURCE_LABEL[s.source]))].join(" · "))}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
                      <dt className="text-[14.5px] text-ink-body">Factsheet</dt>
                      <dd className="m-0 text-right">
                        {factsheetUrl(f) ? (
                          <a href={factsheetUrl(f)!} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                            เปิดเอกสารต้นทาง ↗
                          </a>
                        ) : (
                          <span className="text-[14px] text-ink-muted">{f.meta.sourceFiles.find((s) => s.source === "factsheet")?.file ?? "ยังไม่ได้เชื่อมต่อ"}</span>
                        )}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle py-2.5">
                      <dt className="text-[14.5px] text-ink-body">สถานะข้อมูล</dt>
                      <dd className="m-0">
                        <DataStatusBadge status={fundDataStatus(f)} chipOnly />
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-2.5">
                      <dt className="text-[14.5px] text-ink-body">ข้อมูล ณ วันที่</dt>
                      <dd className="m-0 font-semibold text-ink">
                        {asOf ? `${thaiDate(asOf.value)}${asOf.page !== null ? ` · ${sourceRef(asOf.page, asOf.source)}` : ""}` : NOT_FOUND}
                      </dd>
                    </div>
                  </dl>
                  <h3 className="m-0 mt-4 text-[16px] font-bold">ตัวเลขสำคัญมาจากหน้าไหน</h3>
                  <ul className="m-0 mt-2 flex list-none flex-col p-0 text-[14.5px]">
                    {[
                      pageRow("ค่าใช้จ่ายรวม (TER)", f.fees.ter, docPct),
                      pageRow("ค่าใช้จ่ายของกองทุนหลัก", f.fees.masterFundExpense, docPct),
                      pageRow("ค่าธรรมเนียมการขาย", f.fees.frontEnd, docPct),
                      pageRow("ค่าธรรมเนียมการรับซื้อคืน", f.fees.backEnd, docPct),
                      pageRow("ระดับความเสี่ยง", f.riskLevel, (v) => `${v}/8`),
                      pageRow("NAV ต่อหน่วย", f.nav, (v) => `${navText(v)}${f.navDate.value ? ` ณ ${thaiDate(f.navDate.value)}` : ""}`),
                      pageRow("นโยบายการลงทุน", f.policy, (v) => v),
                      pageRow("ตัวชี้วัด (Benchmark)", f.benchmarkName, (v) => v),
                    ]
                      .filter((r) => r.s.value !== null)
                      .map((r) => (
                        <li key={r.k} className="flex flex-col gap-0.5 border-b border-line-subtle py-2 last:border-0">
                          <span className="flex flex-wrap justify-between gap-2">
                            <span className="text-ink-body">{r.k}</span>
                            <b className="text-ink">
                              {r.text} <span className="font-normal text-ink-muted">· {sourceRef(r.s.page, r.s.source)}</span>
                            </b>
                          </span>
                          {r.s.quote && <q className="text-[13px] text-ink-muted">{r.s.quote}</q>}
                        </li>
                      ))}
                  </ul>
                </Card>
                <Card>
                  <h2 className="m-0 text-[17px] font-bold">ที่มาของข้อมูล</h2>
                  <ul className="m-0 mt-2 flex flex-col gap-1 pl-5 text-[14.5px] text-ink-body">
                    {f.meta.isSample && <li>กองนี้เป็นข้อมูลตัวอย่าง สร้างขึ้นเพื่อสาธิตระบบ ไม่ใช่กองทุนจริง</li>}
                    {f.meta.dataSource && <li>ที่มาของข้อมูล: {f.meta.dataSource}</li>}
                    {f.meta.sourceFiles.map((s) => (
                      <li key={s.file} className="break-all">
                        {SOURCE_LABEL[s.source]}: {s.file}
                      </li>
                    ))}
                    {f.meta.verifiedBy && <li>ตรวจข้อมูลโดย: {f.meta.verifiedBy}</li>}
                  </ul>
                </Card>
              </>
            ),
          },
        ]}
      />

      {/* real funds only: the fund's Factsheet link with a referral code, then the free LINE community */}
      {!f.meta.isSample && <FundReferralCard code={f.code} nameTh={f.nameTh.value ?? f.code} factsheetUrl={factsheetUrl(f)} />}
      {!f.meta.isSample && <CommunityCard />}
    </AppShell>
  );
}
