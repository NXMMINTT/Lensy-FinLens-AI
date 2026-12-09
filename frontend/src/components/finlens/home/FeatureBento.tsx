import Link from "next/link";

import { GENERAL_NOTE } from "@/lib/ask";
import { HOME_CALC, homeFeeDifference, homeFunds, homeRisks, homeTrueCost, RISK_TAG } from "@/lib/homeFunds";
import { baht, docPct, pct } from "@/lib/money";
import { SOURCE_LABEL, sourceRef } from "@/lib/sources";

import { PageRef } from "../chat";
import { FinLensMark } from "../Logo";

import { SectionHead } from "./SectionHead";

/*
 * Four tall cards in a row: the title and one line at the top, a small scene filling the lower part.
 * Every figure is from the two real example funds (lib/homeFunds.ts), with where it came from.
 */

function Card({ title, text, href, children }: { title: string; text: string; href: string; children: React.ReactNode }) {
  return (
    <article className="panel group relative flex flex-col overflow-hidden rounded-card lg:min-h-[440px] transition duration-base hover:border-cloud/20">
      <div className="flex flex-col items-center gap-2 px-6 pt-8 text-center">
        <h3 className="m-0 text-[19px] font-bold leading-snug">
          <Link href={href} className="text-ink no-underline after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="m-0 text-[14px] leading-relaxed text-ink-muted [text-wrap:balance]">{text}</p>
      </div>
      {/* the scene sits on a faint light at the bottom of the card */}
      <div className="relative mt-auto flex flex-col justify-end px-5 pb-6 pt-8 lg:min-h-[250px] [background:radial-gradient(70%_60%_at_50%_100%,rgb(var(--v5-cloud)/0.06),transparent_70%)]">
        {children}
      </div>
    </article>
  );
}

/* ── 1. compare two funds: the yearly cost of each, all layers, and the gap in baht ── */
function CompareScene() {
  const [A, B] = homeFunds();
  return (
    <div className="flex flex-col gap-2">
      {[A, B].map((f) => (
        <div key={f.code} className="flex items-center justify-between gap-2 rounded-btn border border-cloud/10 bg-obsidian/60 px-3.5 py-3">
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] font-semibold text-ink-body">{f.code}</span>
            <span className="text-[11px] text-ink-faint">{f.masterFundExpense ? "2 ชั้น" : "1 ชั้น"}</span>
          </span>
          <span className="font-logo text-[20px] font-bold tabular-nums text-ink">{pct(f.annualCostRate)}</span>
        </div>
      ))}
      <span className="mt-2 self-center rounded-full bg-chat px-3.5 py-1.5 text-[13px] font-semibold text-chat-fg">
        ต่างกัน {baht(homeFeeDifference(A, B))} ใน {HOME_CALC.years} ปี
      </span>
      <span className="self-center text-[11px] text-ink-faint">รวมค่าใช้จ่ายกองหลักแล้ว</span>
    </div>
  );
}

/* ── 2. fee cost in baht ── */
function MoneyScene() {
  const [f] = homeFunds();
  const r = homeTrueCost(f);
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="text-[13px] text-ink-muted">
        {f.code} · {HOME_CALC.principal.toLocaleString("th-TH")} บาท · {HOME_CALC.years} ปี
      </span>
      <span className="font-logo text-[36px] font-extrabold leading-none tracking-[-0.02em] text-gold">{baht(r.feeCost)}</span>
      <span className="text-[13px] font-semibold text-ink-body">เสียค่าธรรมเนียม</span>
      <span className="mt-1 h-1.5 w-full rounded-full bg-cloud/10">
        <span className="block h-full w-[62%] rounded-full bg-gold" />
      </span>
      <span className="text-[11px] text-ink-faint">สมมติผลตอบแทน {pct(HOME_CALC.annualReturn, 0)} ต่อปี ไม่ใช่การคาดการณ์</span>
    </div>
  );
}

/* ── 3. one fund explained: the master fund cost in a lens ── */
function ExplainScene() {
  const [f] = homeFunds();
  const master = f.masterFundExpense!;
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="relative flex h-[132px] w-[132px] items-center justify-center rounded-full border border-cloud/15">
        <span aria-hidden="true" className="absolute inset-3 rounded-full border border-cloud/10" />
        <span className="lens-glass absolute inset-6 rounded-full" />
        <span className="relative flex flex-col leading-tight">
          <span className="font-logo text-[24px] font-extrabold text-gold">{docPct(master.value)}</span>
          <span className="text-[11px] text-ink-muted">ต่อปี</span>
        </span>
      </span>
      <span className="rounded-full border border-gold/50 px-3 py-1 text-[12px] font-semibold text-gold">⚠ Factsheet ไม่ได้แสดงค่านี้</span>
      <span className="flex flex-wrap justify-center gap-1.5">
        {homeRisks(f)
          .slice(0, 2)
          .map((r) => (
            <span key={r.topic} className={`rounded-full border px-2 text-[11px] font-semibold ${RISK_TAG[r.level].className}`}>
              {RISK_TAG[r.level].label} · {r.topic}
            </span>
          ))}
      </span>
      <span className="text-[11px] text-ink-faint">
        {SOURCE_LABEL[master.source]} · {sourceRef(master.page, master.source)}
      </span>
    </div>
  );
}

/* ── 4. ask Lensy ── */
function AskScene() {
  const [f] = homeFunds();
  return (
    <div className="flex flex-col gap-2.5">
      <span className="self-end rounded-2xl rounded-br-sm bg-chat px-3 py-1.5 text-[13px] font-semibold text-chat-fg">กองทุนฟีดเดอร์คืออะไร</span>
      <div className="flex items-end gap-1.5">
        <FinLensMark size={26} />
        <span className="flex flex-col gap-1 rounded-2xl rounded-bl-sm border border-cloud/10 bg-obsidian/60 px-3 py-2 text-[13px] text-ink">
          กองไทยที่ไปลงทุนต่อในกองต่างประเทศ เลยมีค่าใช้จ่าย 2 ชั้นค่ะ
          <span className="self-start rounded bg-sky px-1.5 text-[10.5px] text-ink-muted">{GENERAL_NOTE}</span>
        </span>
      </div>
      <span className="mt-1 flex items-center justify-between gap-2 rounded-full border border-cloud/15 px-3.5 py-2 text-[12px] text-ink-body">
        <span>
          {f.code} TER {docPct(f.ter.value)}
        </span>
        <PageRef {...f.ter} />
      </span>
    </div>
  );
}

export function FeatureBento() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20 px-5 py-20 md:px-6">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHead label="ฟีเจอร์" id="features-title" title="น้อง Lensy ช่วยอะไรได้บ้าง" sub="ทุกตัวเลขบอกที่มา เปิดเอกสารต้นฉบับได้" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card href="/compare" title="เทียบ 2 กองเคียงกัน" text="วางค่าใช้จ่ายทุกชั้นเทียบกัน ชั้นที่ซ่อนอยู่ก็เห็น">
            <CompareScene />
          </Card>
          <Card href="/calculator" title="เสียค่าธรรมเนียมไปกี่บาท" text="ค่าธรรมเนียมในเอกสารเขียนเป็น % น้องคำนวณให้ว่าคิดเป็นเงินเท่าไร ตามจำนวนปีที่ถือ">
            <MoneyScene />
          </Card>
          <Card href="/explain" title="ดูทีละกองแบบเข้าใจง่าย" text="มีค่าใช้จ่ายอะไร ซ่อนอยู่หน้าไหน เสี่ยงเรื่องไหน">
            <ExplainScene />
          </Card>
          <Card href="/chat" title="ถามน้อง Lensy ได้เลย" text="ศัพท์การเงินอธิบายให้ ตัวเลขของกองตอบจากเอกสารเท่านั้น">
            <AskScene />
          </Card>
        </div>
      </div>
    </section>
  );
}
