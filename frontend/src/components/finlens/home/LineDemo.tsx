/* "น้อง Lensy ใน LINE": three chat screens that follow the steps as the page scrolls.
 * Every figure, source and label comes from the two real example funds through the app's own
 * functions (lib/homeFunds.ts → totalAnnualCostRate, trueCost, riskRules), never typed in here. */
import { NOT_FOUND, totalCostLabel } from "@/lib/disclaimer";
import { HOME_CALC, homeFeeDifference, homeFunds, homeRisks, homeTrueCost, MASTER_COST_NOTE, RISK_TAG } from "@/lib/homeFunds";
import { baht, docPct, pct } from "@/lib/money";

import { AnswerCard, BotMsg, ChatBody, LensyChatHeader, PageRef, UserMsg } from "../chat";

import { Phone, ScrollSteps } from "./ScrollSteps";

/** LINE chat with the message bar at the bottom. */
function ChatScreen({ children }: { children: React.ReactNode }) {
  return (
    <Phone>
      <LensyChatHeader />
      <ChatBody>{children}</ChatBody>
      <div className="flex items-center gap-2 border-t border-cloud/10 px-3 pb-4 pt-2.5 text-ink-muted">
        <span className="text-lg leading-none">+</span>
        <span className="flex-1 rounded-full bg-cloud/[0.06] px-3 py-1.5">Aa</span>
      </div>
    </Phone>
  );
}

/* 1. two funds in one message → every fee layer side by side */
function CompareScreen() {
  const [A, B] = homeFunds();
  return (
    <ChatScreen>
      <UserMsg>
        {A.code} กับ {B.code}
      </UserMsg>
      <AnswerCard title="เทียบค่าใช้จ่ายทุกชั้น">
        {[A, B].map((f) => (
          <div key={f.code} className="flex flex-col gap-1 rounded-xl border border-cloud/10 bg-cloud/[0.03] px-2.5 py-2">
            <b className="text-[12px] leading-snug">
              {f.code} · {f.nameTh}
            </b>
            <span className="flex items-baseline justify-between gap-2">
              <span>ค่าใช้จ่ายของกองนี้ (TER) {docPct(f.ter.value)}</span>
              <PageRef page={f.ter.page} source={f.ter.source} />
            </span>
            {f.masterFundExpense ? (
              <span className="flex items-baseline justify-between gap-2 border-l-2 border-gold pl-1.5 text-gold">
                <span>+ กองทุนหลัก {docPct(f.masterFundExpense.value)}</span>
                <PageRef page={f.masterFundExpense.page} source={f.masterFundExpense.source} />
              </span>
            ) : (
              <span className="text-ink-muted">กองทุนหลัก: {NOT_FOUND}</span>
            )}
            <span className="mt-0.5 flex items-baseline justify-between gap-2 border-t border-cloud/10 pt-1">
              <b>{totalCostLabel(f.costIsEstimate)}</b>
              <b className="font-logo text-[14px] text-ink">{pct(f.annualCostRate)}</b>
            </span>
          </div>
        ))}
        <span className="text-[10.5px] font-semibold leading-snug text-gold">⚠ {MASTER_COST_NOTE}</span>
      </AnswerCard>
    </ChatScreen>
  );
}

/* 2. one fund → the risks people tend to miss, labelled by the app's rules */
function RiskScreen() {
  // fund B: its verified record gives the fuller risk picture (currency, concentration, …)
  const [, B] = homeFunds();
  return (
    <ChatScreen>
      <UserMsg>{B.code}</UserMsg>
      <AnswerCard title="ความเสี่ยงที่ควรรู้">
        {homeRisks(B).slice(0, 3).map((r) => (
          <div key={`${r.topic}-${r.detail}`} className="flex flex-col gap-0.5 border-b border-cloud/10 pb-1.5 last:border-0 last:pb-0">
            <span className="flex items-center gap-1.5">
              <span className={`rounded-full border px-1.5 text-[10px] font-bold ${RISK_TAG[r.level].className}`}>{RISK_TAG[r.level].label}</span>
              <b className="text-[11.5px]">{r.topic}</b>
            </span>
            <span className="flex items-baseline justify-between gap-2">
              <span>{r.detail}</span>
              <PageRef page={r.page} source={r.source} />
            </span>
          </div>
        ))}
      </AnswerCard>
      <BotMsg>ป้ายมาจากกฎที่ตั้งไว้ ไม่ได้บอกว่ากองดีหรือไม่ดีค่ะ</BotMsg>
    </ChatScreen>
  );
}

/* 3. a money question → baht from trueCost, with the assumptions */
function MoneyScreen() {
  const [A, B] = homeFunds();
  const principal = HOME_CALC.principal.toLocaleString("th-TH");
  return (
    <ChatScreen>
      <UserMsg>
        ลงทุน {principal} บาท {HOME_CALC.years} ปี เสียกี่บาท
      </UserMsg>
      <AnswerCard title="เสียค่าธรรมเนียมเป็นเงินบาท">
        {[A, B].map((f) => (
          <span key={f.code} className="flex items-baseline justify-between gap-2">
            <span>{f.code}</span>
            <b className="font-logo text-[14px] text-ink">{baht(homeTrueCost(f).feeCost)}</b>
          </span>
        ))}
        <span className="rounded-lg bg-chat px-2 py-1 text-center font-bold text-chat-fg">ต่างกัน {baht(homeFeeDifference(A, B))}</span>
        <span className="text-[10px] text-ink-muted">
          สมมติผลตอบแทน {pct(HOME_CALC.annualReturn, 0)} ต่อปี ไม่ใช่การคาดการณ์ · คำนวณด้วยสูตร ไม่ได้ให้ AI คิด
        </span>
      </AnswerCard>
    </ChatScreen>
  );
}

/** Behind the phone: a soft light and two faint lens rings centred on it (no glow: v5 keeps glow for banners). */
function Halo() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
      <span className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--v5-cloud)/0.07),transparent)]" />
      <span className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cloud/[0.07] max-sm:hidden" />
      <span className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cloud/[0.04] max-sm:hidden" />
    </span>
  );
}

export function LineDemo() {
  return (
    <section id="line-demo" aria-labelledby="line-demo-title" className="scroll-mt-16">
      <ScrollSteps
        head={
          <>
            <h2 id="line-demo-title" className="m-0 text-[28px] font-bold leading-tight md:text-[32px]">
              คุยใน LINE
              <br />
              เหมือนถามเพื่อน
            </h2>
            <p className="m-0 text-ink-muted">ไม่ต้องเปิดเอกสารหลายสิบหน้า พิมพ์ชื่อกองแล้วน้อง Lensy สรุปให้</p>
          </>
        }
        steps={[
          ["พิมพ์ 2 กองในข้อความเดียว", "น้องวางค่าใช้จ่ายทุกชั้นเทียบกัน รวมถึงชั้นที่ Factsheet ไม่ได้แสดง"],
          ["พิมพ์ชื่อกองเดียว", "น้องเตือนความเสี่ยงที่มักมองข้าม เช่น ค่าเงิน และการลงทุนกระจุกตัว"],
          ["ถามว่าเสียกี่บาท", "น้องคำนวณให้ว่าแต่ละกองเสียค่าธรรมเนียมเป็นเงินเท่าไร และต่างกันเท่าไร"],
        ]}
        decor={<Halo />}
        visuals={[<CompareScreen key="compare" />, <RiskScreen key="risk" />, <MoneyScreen key="money" />]}
      />
    </section>
  );
}
