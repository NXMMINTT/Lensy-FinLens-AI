import { Briefcase, ChevronDown, Info } from "lucide-react";
import Image from "next/image";
import { SITEMAP } from "@/lib/sitemap";
import Link from "next/link";
import { LineAddFriendButton } from "@/components/brand/LineAddFriendButton";
import { GLOSSARY } from "@/lib/glossary";
import { LearnCard } from "./learn/LearnCard";
import { homeFunds } from "@/lib/homeFunds";
import { SOURCE_LABEL, sourceRef } from "@/lib/sources";

import { Icon } from "./Icon";
import { HeroLens } from "./home/HeroLens";
import { SectionHead } from "./home/SectionHead";
import { TermShowcase } from "./home/TermShowcase";
import { FinLensWordmark } from "./Logo";

/* ── Hero: the name, large, with the lens on display in front of it ── */

/** Soft silk folds behind the hero: wide blurred bands and a few thin sheen lines. */
function Silk() {
  const folds = [
    "M-100 150 C 220 -20 460 330 800 150 S 1300 -40 1540 90",
    "M-100 360 C 260 170 520 600 860 360 S 1320 140 1540 320",
    "M-100 600 C 240 420 560 820 900 600 S 1330 400 1540 560",
  ];
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full blur-[28px]">
        {folds.map((d) => (
          <path key={d} d={d} fill="none" strokeWidth="110" className="stroke-cloud/[0.05]" />
        ))}
      </svg>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {folds.map((d) => (
          <path key={d} d={d} fill="none" strokeWidth="1" transform="translate(0 46)" className="stroke-cloud/[0.07]" />
        ))}
      </svg>
    </span>
  );
}

export function Hero() {
  return (
    // the home page banner: the only place with a glow (theme-v5)
    <section aria-labelledby="hero-title" className="hero-glow relative isolate overflow-hidden">
      <Silk />
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center px-5 pb-8 pt-[108px] md:px-6 lg:min-h-[100svh] lg:pt-[100px]">
        <p className="m-0 mb-3 text-[14px] tracking-[0.04em] text-ink-muted">สำหรับคนที่อยากเข้าใจเงินของตัวเองมากขึ้น</p>
        <span aria-hidden="true" className="block select-none font-logo text-[clamp(58px,min(15.5vw,24svh),196px)] font-extrabold leading-[0.82] tracking-[-0.045em] text-ink">
          FINLENS
        </span>

        {/* left: the question and the way in; middle: the lens, rising into the name; right: three short notes */}
        <div className="-mt-2 grid w-full items-end gap-10 lg:-mt-[72px] lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          {/* the big name is the display type, so the question is a quiet two-line statement beside the lens */}
          <div className="order-2 flex min-w-0 flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:pb-[72px] lg:text-left">
            <h1 id="hero-title" className="m-0 text-[24px] font-medium leading-[1.5] sm:text-[26px]">
              {/* Thai has no spaces between words: each phrase stays whole, lines break only between phrases */}
              <span className="whitespace-nowrap">ลงทุนอยู่ทุกวัน</span> <span className="whitespace-nowrap">แต่รู้หรือเปล่า…</span>
              <br />
              <span className="whitespace-nowrap">เงินของคุณ</span> <span className="whitespace-nowrap text-ink-muted">กำลังเสียค่าอะไรไปบ้าง?</span>
            </h1>
            <LineAddFriendButton label="เริ่มต้นทำความเข้าใจการลงทุนฟรี" className="w-full justify-center text-[16px] sm:w-auto" />
          </div>

          <div className="order-1 flex flex-col items-center lg:order-2">
            <HeroLens />
            <a
              href="#about"
              aria-label="เลื่อนลง"
              className="mt-3 hidden h-11 w-16 items-center justify-center rounded-full border border-cloud/40 text-ink-muted transition duration-base hover:border-cloud hover:text-ink lg:inline-flex"
            >
              <ChevronDown size={18} aria-hidden="true" />
            </a>
          </div>

          {/* one row, level with the button on the left; small dots between the notes */}
          <ul className="order-3 m-0 flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-1 p-0 text-[14px] text-ink-muted lg:flex-nowrap lg:justify-end lg:pb-[86px]">
            {["ไม่มีค่าสมัคร", "เครื่องมือหลักใช้ฟรี", "เลือกเส้นทางได้เอง"].map((t, i) => (
              <li key={t} className="flex items-center gap-3 whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-cloud/35" />}
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── About: what FinLens is, in two columns split by a hairline ── */

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 px-5 pt-24 md:px-6">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 id="about-title" className="m-0 font-logo text-[28px] font-extrabold uppercase tracking-[-0.01em] md:text-[32px]">
            FinLens AI
          </h2>
          <p className="m-0 text-[14px] text-ink-muted">
            <span className="whitespace-nowrap">ผู้ช่วยการเงิน</span>
            <wbr />
            <span className="whitespace-nowrap">ที่ทำให้เห็นค่าใช้จ่ายที่มองไม่เห็น</span>
          </p>
        </div>
        <div className="grid w-full gap-6 text-center md:grid-cols-[1fr_auto_1fr] md:gap-10">
          {/* left: what FinLens does; right: the two ways to go. Three lines each, so the two sides balance */}
          <p className="m-0 text-[16px] leading-[1.8] text-ink-body md:text-right">
            เปรียบเทียบกองทุน คำนวณค่าธรรมเนียมเป็นเงินบาท
            <br />
            และอธิบายความเสี่ยงด้วยภาษาง่าย
            <br />
            ทุกตัวเลขตรวจสอบย้อนกลับไปยังเอกสารต้นทางได้
          </p>
          <span aria-hidden="true" className="mx-auto h-px w-12 bg-cloud/30 md:h-auto md:w-px" />
          <p className="m-0 text-[16px] leading-[1.8] text-ink-body md:text-left">
            อยากลงทุนเองก็มีเครื่องมือให้ใช้ฟรี
            <br />
            อยากให้มืออาชีพช่วยดูแลก็เชื่อมต่อผู้เชี่ยวชาญได้
            <br />
            เลือกเส้นทางที่เหมาะกับคุณ
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── How it works: 3 steps ── */

export function HowItWorks() {
  const [A, B] = homeFunds();
  const steps = [
    {
      no: 1,
      title: "พิมพ์ชื่อสิ่งที่จะลงทุนที่ลังเล",
      text: "ใส่ 2 กองในข้อความเดียวได้ ทั้งใน LINE และบนเว็บ",
      body: (
        <span className="rounded-2xl rounded-br-sm bg-chat px-3 py-1.5 text-chat-fg">
          {A.code} กับ {B.code}
        </span>
      ),
    },
    {
      no: 2,
      title: "น้อง Lensy อ่านเอกสารทั้งสอง",
      text: "ดึงค่าจาก Factsheet ของไทย และเอกสารของกองหลักต่างประเทศ ทุกตัวเลขบอกที่มา",
      body: (
        <span className="flex flex-wrap gap-1.5">
          {[A, B].map((f) => `${f.code} · Factsheet${f.masterFundExpense ? ` + ${SOURCE_LABEL[f.masterFundExpense.source]}` : ""}`).map((t) => (
            <span key={t} className="rounded-md border border-cloud/10 bg-cloud/[0.04] px-2 py-1 text-[13px] text-ink-body">
              <Icon name="doc" size={14} className="mr-1 text-gold" />
              {t}
            </span>
          ))}
        </span>
      ),
    },
    {
      no: 3,
      title: "เห็นค่าใช้จ่ายเทียบกัน",
      text: "ทุกชั้นเคียงกัน ส่วนต่างเป็นบาท",
      body: (
        <div className="w-full overflow-hidden rounded-btn border border-cloud/10 text-[13px]">
          <div className="border-b border-cloud/10 bg-cloud/[0.04] px-3 py-1.5 font-semibold text-gold">ค่าใช้จ่ายทุกชั้น</div>
          <div className="flex flex-col gap-1.5 px-3 py-2">
              {[A, B].map((f) => (
                <div key={f.code} className="flex flex-col">
                  <span className="whitespace-nowrap font-semibold text-ink">{f.code}</span>
                  <span className="text-[12px] text-ink-muted">
                    กองไทย {sourceRef(f.ter.page, f.ter.source)}
                    {f.masterFundExpense ? ` + กองหลัก ${sourceRef(f.masterFundExpense.page, f.masterFundExpense.source)}` : ""}
                  </span>
                </div>
              ))}
          </div>
        </div>
      ),
    },
  ];
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 px-5 py-20 md:px-6">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-8">
        <SectionHead label="วิธีใช้" id="how-title" title="ใช้ง่าย 3 ขั้น" />
        <ol className="m-0 mt-2 grid list-none gap-5 p-0 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.no} className="panel relative flex flex-col gap-3 rounded-card p-7">
              <span className="font-logo text-[48px] font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--v5-gold)/0.75)]">0{s.no}</span>
              <h3 className="m-0 mt-2 text-[20px] font-bold">{s.title}</h3>
              <p className="m-0 text-ink-muted">{s.text}</p>
              <div className="mt-auto flex min-h-[64px] items-end">{s.body}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Pricing: the free plan as one wide receipt ── */

const FREE_FEATURES: [string, string][] = [
  ["เทียบค่าใช้จ่ายทุกชั้นของหลายกอง", "รวมชั้นของกองทุนหลักที่ Factsheet ไม่ได้แสดง"],
  ["คำนวณส่วนต่างเป็นเงินบาท", "ปรับเงินลงทุนและจำนวนปีได้เอง"],
  ["อธิบายทีละกอง พร้อมความเสี่ยง", "ทุกตัวเลขบอกที่มาและเลขหน้า"],
  ["ถามน้อง Lensy เรื่องการเงิน", "ภาษาง่าย ทั้งใน LINE และบนเว็บ"],
];

function Check() {
  return (
    <span aria-hidden="true" className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cloud/35 text-ink">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5 10 17.5 19 7" />
      </svg>
    </span>
  );
}

function FreeReceipt() {
  return (
    <article className="w-full max-w-[820px]">
      <div className="panel relative grid overflow-hidden rounded-card md:grid-cols-[0.9fr_1.1fr]">
        {/* left: plan and price */}
        <div className="relative flex flex-col gap-4 bg-cloud/[0.03] px-7 pb-7 pt-8 md:px-9">
          <span className="absolute right-6 top-7 rounded-full border border-cloud/30 px-3 py-0.5 text-[13px] font-semibold text-ink-muted">
            ใช้ฟรี
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="m-0 text-[26px] font-bold text-ink">Free</h3>
            <p className="m-0 text-[16px] text-ink-muted">ฟีเจอร์หลักครบ ใช้ได้ทั้ง LINE และเว็บ</p>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-logo text-[72px] font-extrabold leading-none tracking-[-0.03em] text-ink">฿0</span>
            <span className="pb-2 text-[16px] font-medium text-ink-muted">ไม่มีค่าสมัคร</span>
          </div>
          <div className="mt-auto flex flex-col items-start gap-2 pt-2">
            <LineAddFriendButton label="เพิ่มเพื่อนน้อง Lensy" />
            <p className="m-0 text-[13px] text-ink-muted">ช่วงเดโมยังไม่เปิดรับชำระเงิน</p>
          </div>
        </div>

        {/* right: what is included */}
        <div className="flex flex-col gap-1 border-t border-cloud/10 px-7 py-7 md:border-l md:border-t-0 md:px-9 md:py-8">
          <span className="mb-3 text-[13px] font-bold tracking-wide text-ink-muted">สิ่งที่ได้</span>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {FREE_FEATURES.map(([title, sub]) => (
              <li key={title} className="flex gap-3">
                <Check />
                <span className="flex flex-col">
                  <span className="text-[16px] font-semibold text-ink">{title}</span>
                  <span className="text-[14px] text-ink-muted">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/* ── Option 02: a licensed partner manages the portfolio (FinLens only connects) ── */

const PRO_POINTS = [
  "รับข้อมูลเกี่ยวกับบริการบริหารพอร์ต",
  "ทำความเข้าใจรูปแบบและเงื่อนไขบริการ",
  "เชื่อมต่อผู้เชี่ยวชาญเพื่อประเมินความเหมาะสม",
  "มีผู้ให้บริการที่ตรวจสอบข้อมูลได้",
];
const TRINITY_URL = "https://www.trinitythai.com";

function ProfessionalCard() {
  return (
    <article aria-labelledby="pro-title" className="w-full max-w-[820px]">
      <div className="relative grid overflow-hidden rounded-card border border-gold/40 bg-cloud/[0.02] md:grid-cols-[1.05fr_0.95fr]">
        {/* left: what it is, and the way to the partner */}
        <div className="relative flex flex-col gap-4 bg-gradient-to-br from-gold/[0.12] via-gold/[0.03] to-transparent px-7 pb-7 pt-8 md:px-9">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full border border-gold/50 px-3 py-1 text-[13px] font-bold tracking-[0.12em] text-gold-ink">OPTION 02</span>
            <span aria-hidden="true" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold">
              <Briefcase size={24} />
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-bold tracking-[0.16em] text-gold-ink">PROFESSIONAL MANAGEMENT</span>
            <h3 id="pro-title" className="m-0 text-[28px] font-bold leading-tight text-ink md:text-[32px]">
              ให้มืออาชีพช่วยบริหาร
            </h3>
          </div>
          <p className="m-0 text-[16px] leading-relaxed text-ink-body">
            สำหรับคนที่ไม่มีเวลาอ่านข้อมูล วิเคราะห์ตลาด หรือติดตามพอร์ตด้วยตัวเอง และต้องการให้ผู้เชี่ยวชาญช่วยดูแลการลงทุน
          </p>

          <div className="mt-auto flex flex-col gap-4 pt-2">
            <a
              href={TRINITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-btn bg-gold px-7 text-[16px] font-bold text-obsidian no-underline transition hover:-translate-y-0.5 hover:brightness-105 md:self-start"
            >
              ค้นหาผู้เชี่ยวชาญจาก Trinity
            </a>
            <div className="flex items-center gap-3 rounded-btn border border-cloud/10 bg-cloud/[0.03] px-4 py-3">
              <Image src="/brand/trinity-logo.png" alt="โลโก้ Trinity" width={44} height={44} className="h-11 w-11 shrink-0 rounded-lg object-contain" />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[16px] font-bold tracking-wide text-ink">TRINITY SECURITIES</span>
                <span className="text-[13px] text-ink-muted">Anchor Partner · Professional Portfolio Management</span>
              </span>
            </div>
          </div>
        </div>

        {/* right: what the person gets */}
        <div className="flex flex-col gap-1 border-t border-cloud/10 px-7 py-7 md:border-l md:border-t-0 md:px-9 md:py-8">
          <span className="mb-3 text-[13px] font-bold tracking-wide text-ink-muted">สิ่งที่ได้</span>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {PRO_POINTS.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5 10 17.5 19 7" />
                  </svg>
                </span>
                <span className="text-[16px] font-semibold text-ink">{t}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-auto flex items-start gap-2 pt-6 text-[13px] leading-relaxed text-ink-muted">
            <Info aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
            FinLens AI เป็นแพลตฟอร์มข้อมูลและเชื่อมต่อผู้ให้บริการ การบริหารพอร์ตดำเนินการโดยผู้ให้บริการโดยตรง
          </p>
        </div>
      </div>
    </article>
  );
}

export function PricingTable() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 px-5 py-20 md:px-6">
      <div className="mx-auto flex max-w-[920px] flex-col items-center gap-10">
        <SectionHead
          label="ราคา"
          id="pricing-title"
          title="ใช้ได้ฟรี ทุกฟีเจอร์"
          sub="เทียบกองทุน ดูทีละกอง คำนวณเป็นบาท และถามน้อง Lensy ไม่มีค่าใช้จ่าย"
        />

        <FreeReceipt />

        <div className="-my-4 flex w-full max-w-[820px] items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cloud/15" />
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cloud/15 text-[14px] font-semibold text-ink-muted">หรือ</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cloud/15" />
        </div>

        <ProfessionalCard />
        <Link href="/pricing" className="-mt-4 text-[15px] font-bold text-brand underline-offset-4 hover:underline">
          ดูแพ็กเกจทั้งหมดและเปรียบเทียบสิทธิ →
        </Link>
      </div>
    </section>
  );
}

/* ── Meanings: the investment-type terms from the glossary as a showcase (the FAQ is the accordion) ── */

export function MeaningSection() {
  const group = GLOSSARY[0];
  return (
    <section id="glossary" aria-labelledby="glossary-title" className="scroll-mt-20 overflow-hidden py-20">
      <TermShowcase
        terms={group.terms}
        title={
          <SectionHead
            align="left"
            label="ความหมาย"
            id="glossary-title"
            title={
              <>
                ความหมาย
                <br />
                {group.title}
              </>
            }
            sub="ศัพท์ที่เจอบ่อย อธิบายแบบเข้าใจง่าย"
          />
        }
      />
      <div className="mx-auto mt-14 max-w-[1100px] px-5 md:px-6">
        <LearnCard wide quiet />
      </div>
    </section>
  );
}

/* ── FAQ: accordion ── */

const FAQ: [string, string][] = [
  ["ค่าธรรมเนียมแฝงคืออะไร", "ค่าใช้จ่ายที่ไม่ได้จ่ายตอนกดซื้อ แต่ถูกหักจากเงินในกองทุนทุกปีค่ะ เช่น กองที่ไปลงทุนต่อในกองต่างประเทศ จะมีค่าใช้จ่ายของกองทุนหลักอีกชั้น ซึ่ง Factsheet ของกองไทยไม่ได้แสดง ต้องไปหาจากเอกสารของกองหลักต่างประเทศ น้องรวมทุกชั้นให้ พร้อมบอกที่มา"],
  ["ข้อมูลมาจากไหน เชื่อได้แค่ไหน", "ตัวเลขของกองมาจาก Factsheet หนังสือชี้ชวน เอกสารของกองหลัก หรือข้อมูลที่ ก.ล.ต. เผยแพร่ค่ะ ทุกกองบอกที่มาของข้อมูลไว้ท้ายหน้า ถ้าเอกสารไม่มี น้องจะบอกว่าไม่พบ ไม่เดา ส่วนศัพท์การเงินทั่วไป น้องอธิบายได้โดยติดป้ายว่าเป็นความรู้ทั่วไป"],
  ["บอกได้ไหมว่ากองไหนดีที่สุด", "น้องไม่แนะนำให้ซื้อหรือขาย และไม่จัดอันดับกองทุนค่ะ แต่ช่วยวางค่าใช้จ่ายและความเสี่ยงของแต่ละกองเทียบกันให้ดูได้"],
  ["ถามเรื่องการเงินทั่วไปได้ไหม", "ได้ค่ะ ถามความหมายของศัพท์หรือแนวคิดได้ เช่น TER คืออะไร กองทุนรวมฟีดเดอร์ต่างจากกองทั่วไปยังไง หรือดอกเบี้ยทบต้นทำงานยังไง น้องอธิบายด้วยภาษาง่ายและติดป้าย \"ความรู้ทั่วไป\" ให้เห็นว่าไม่ได้มาจากเอกสารของกองใด คำตอบแบบนี้ไม่มีตัวเลข และน้องไม่พูดเรื่องราคา ข่าว หรือคาดการณ์ตลาด ส่วนตัวเลขของกองยังบอกที่มาเสมอ"],
  ["ตัวเลขเป็นบาทคำนวณยังไง", "คำนวณด้วยสูตรในระบบ ไม่ได้ให้ AI คิดค่ะ ใช้ค่าธรรมเนียมจากเอกสาร กับผลตอบแทนสมมติที่ปรับเองได้ (ค่าเริ่มต้น 6% ต่อปี) ซึ่งเป็นสมมติฐาน ไม่ใช่การคาดการณ์"],
  ["เก็บข้อมูลส่วนตัวอะไรบ้าง", "เก็บเท่าที่จำเป็นค่ะ ไม่ต้องโหลดแอปหรือสมัครสมาชิก ใช้บัญชี LINE ที่มีอยู่ ไม่ขอชื่อ เบอร์โทร หรือข้อมูลบัญชี และรหัสผู้ใช้ LINE ถูกแปลงเป็นรหัสที่ย้อนกลับไม่ได้ (hash) ก่อนบันทึก"],
];

export function FaqAccordion() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 px-5 py-20 md:px-6">
      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHead align="left" label="ถามบ่อย" id="faq-title" title="คำถามที่พบบ่อย" sub="ไม่เจอคำตอบ ถามน้อง Lensy ใน LINE ได้เลยค่ะ" />
        <div className="flex flex-col border-t border-cloud/10">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-cloud/10">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-1 py-4 text-[16px] font-semibold transition duration-base hover:text-gold [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cloud/25 text-ink transition-transform duration-base group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="m-0 max-w-[680px] px-1 pb-6 leading-[1.8] text-ink-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA + footer ── */

export function StartCta() {
  return (
    <section aria-label="เริ่มใช้งาน" className="relative px-5 py-24 md:px-6">
      <span aria-hidden="true" className="gold-rule absolute inset-x-0 top-0 h-px" />
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 className="m-0 text-[28px] font-bold leading-snug md:text-[32px]">
          ลังเลระหว่าง 2 กอง?
          <br />
          ให้น้อง Lensy <span className="whitespace-nowrap">เทียบให้ดูก่อน</span>
        </h2>
        <p className="m-0 text-[16px] text-ink-muted">เพิ่มเพื่อนใน LINE แล้วพิมพ์ชื่อกองที่สนใจได้เลยค่ะ</p>
        <LineAddFriendButton label="เพิ่มเพื่อนน้อง Lensy" className="mt-3" />
      </div>
    </section>
  );
}

/** Every page using this footer carries the "not investment advice" line. */
export function LandingFooter() {
  return (
    <footer className="theme-dark relative">
      <span aria-hidden="true" className="gold-rule absolute inset-x-0 top-0 h-px" />
      {/* logo and what FinLens is, then one quiet line: links on the left, the event on the right */}
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pb-8 pt-12 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex flex-col gap-2">
          <FinLensWordmark />
          <p className="m-0 text-[16px] text-ink-muted">
            <span className="whitespace-nowrap">ผู้ช่วยการเงิน</span>
            <wbr />
            <span className="whitespace-nowrap">ที่ทำให้เห็นค่าใช้จ่ายที่มองไม่เห็น</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2 self-start md:self-auto">
          <Link href="/trust" className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-[14px] font-semibold text-ink-muted no-underline transition hover:border-gold/60 hover:text-ink">
            Trust Center
          </Link>
          <Link href="/privacy" className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-[14px] font-semibold text-ink-muted no-underline transition hover:border-gold/60 hover:text-ink">
            ความเป็นส่วนตัว
          </Link>
        </div>
      </div>
      {/* every page by the brief's sitemap groups */}
      <nav aria-label="ทุกหน้า" className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-5 px-5 pb-6 text-[14px] md:grid-cols-5 md:px-6">
        {SITEMAP.map((g) => (
          <div key={g.id} className="flex flex-col gap-1.5">
            <b className="text-[13px] text-ink">{g.title}</b>
            {g.pages
              .filter((p) => p.menu !== false)
              .map((p) => (
                <Link key={p.href} href={p.href} className="text-ink-body no-underline hover:text-brand">
                  {p.label}
                </Link>
              ))}
          </div>
        ))}
      </nav>
      <p className="mx-auto max-w-[1200px] px-5 pb-5 text-[13px] text-ink-muted md:px-6">
        บางหน้ายังเป็นต้นแบบ ดูสถานะของทุกหน้าได้ที่{" "}
        <Link href="/menu" className="font-semibold text-brand">
          เมนูทั้งหมด
        </Link>
      </p>
      <div className="border-t border-line-subtle">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 text-[13px] text-ink-faint md:px-6">
          <span>© 2026 FinLens AI</span>
          <span>ผลงานส่ง Trinity Hackathon 2026</span>
        </div>
      </div>
    </footer>
  );
}
