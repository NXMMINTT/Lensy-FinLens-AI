import type { Metadata } from "next";
import Link from "next/link";

import { BookOpen, Newspaper, ShieldAlert, SpellCheck } from "lucide-react";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { GlossarySearch } from "@/components/finlens/learn/GlossarySearch";
import { GENERAL_NOTE } from "@/lib/ask";
import { GLOSSARY } from "@/lib/glossary";
import { chapterTitle, learnGroup, LEARN, type LearnGroup } from "@/lib/learn";

export const metadata: Metadata = {
  title: "FinLens Academy | FinLens AI",
  description: "เปลี่ยนข้อมูลยากให้กลายเป็นบทเรียนสั้น พื้นฐานกองทุน ความเสี่ยง คำศัพท์ และบทความ เรียนรู้แล้วทดลองใช้เครื่องมือทันที ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

const CARDS = [
  { id: "basics", title: "ข้อมูลพื้นฐาน", text: "กองทุนคืออะไร? เริ่มต้นอย่างไร?", Icon: BookOpen },
  { id: "risk", title: "ความเสี่ยง", text: "เข้าใจความผันผวนและปัจจัยเสี่ยง", Icon: ShieldAlert },
  { id: "glossary", title: "คำศัพท์", text: "ค้นหา NAV, TER, RSI และศัพท์อื่น ๆ", Icon: SpellCheck },
  { id: "articles", title: "บทความและวิดีโอ", text: "เรียนรู้แล้วทดลองใช้เครื่องมือทันที", Icon: Newspaper },
];

/** Each lesson chapter ends at the tool where it can be tried. */
const TRY: Record<string, { label: string; href: string }> = {
  a: { label: "ดูกองทุนทีละกอง", href: "/explain" },
  b: { label: "เทียบความเสี่ยงและต้นทุน", href: "/compare" },
  c: { label: "ลองคำนวณค่าธรรมเนียม", href: "/calculator?cat=xray" },
  d: { label: "ดูเงื่อนไขการขายคืนของกอง", href: "/explain" },
  e: { label: "เช็กสัญญาณเตือนกลโกง", href: "/red-flags" },
  f: { label: "ดูค่าใช้จ่ายกองหลักต่างประเทศ", href: "/compare" },
  g: { label: "ถามน้อง Lensy เรื่องภาษี", href: "/chat?q=" + encodeURIComponent("RMF กับ SSF ต่างกันอย่างไร") },
  h: { label: "ดูที่มาของข้อมูลกอง", href: "/explain" },
};

const RISK_TERMS = new Set(["risk-level", "fx-hedge", "concentration", "settlement", "feeder", "master-expense"]);

function Chapter({ g }: { g: LearnGroup }) {
  const t = TRY[g.id];
  return (
    <li className="flex flex-col gap-2 rounded-[20px] border border-line bg-surface p-4">
      <Link href={`/learn/${g.id}`} className="text-[17px] font-bold leading-snug text-ink no-underline hover:text-brand">
        {chapterTitle(g)}
      </Link>
      <p className="m-0 line-clamp-2 text-[14px] text-ink-muted">{g.items.slice(0, 2).map((it) => it.q).join(" · ")}</p>
      <span className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
        <Link href={`/learn/${g.id}`} className="font-semibold text-brand underline-offset-4 hover:underline">
          อ่านบทเรียน
        </Link>
        {t && (
          <Link href={t.href} className="font-semibold text-brand underline-offset-4 hover:underline">
            {t.label} →
          </Link>
        )}
      </span>
    </li>
  );
}

function Section({ id, title, children, aside }: { id: string; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={`${id}-title`} className="m-0 text-[22px] font-bold">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/**
 * FinLens Academy (brief 06): the learning pages in one place, each lesson linked to the tool it
 * explains. Lessons are kept apart from market news (/news). Existing pages (/learn, /glossary,
 * /checklist, /red-flags) are linked, not moved.
 */
export default function AcademyPage() {
  const chapters = (ids: string[]) => ids.map((id) => learnGroup(id)).filter((g): g is LearnGroup => Boolean(g));
  const riskTerms = GLOSSARY.flatMap((g) => g.terms).filter((t) => RISK_TERMS.has(t.id));

  return (
    <AppShell>
      <PageHeader label="FinLens Academy" title="เปลี่ยนข้อมูลยาก" mark="ให้กลายเป็นบทเรียนสั้น" text="พื้นฐาน ความเสี่ยง คำศัพท์ และบทความ อ่านจบได้เร็ว แล้วลองใช้เครื่องมือจริงต่อได้ทันที" pose="idea" />

      <nav aria-label="หมวดของ Academy" className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {CARDS.map(({ id, title, text, Icon }) => (
          <a key={id} href={`#${id}`} className="flex flex-col gap-2 rounded-[22px] border border-line bg-surface p-4 text-ink no-underline transition hover:-translate-y-0.5 hover:border-brand">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <b className="text-[17px] leading-snug">{title}</b>
            <span className="text-[13.5px] leading-snug text-ink-muted">{text}</span>
          </a>
        ))}
      </nav>

      <Section id="basics" title="ข้อมูลพื้นฐาน">
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
          {chapters(["a", "d", "e"]).map((g) => (
            <Chapter key={g.id} g={g} />
          ))}
        </ul>
        <p className="m-0 text-[14px] text-ink-muted">
          ก่อนซื้อกองแรก ลองใช้{" "}
          <Link href="/checklist" className="font-semibold text-brand">
            เช็กลิสต์ก่อนซื้อ
          </Link>
        </p>
      </Section>

      <Section id="risk" title="ความเสี่ยง">
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
          {chapters(["b", "f"]).map((g) => (
            <Chapter key={g.id} g={g} />
          ))}
        </ul>
        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {riskTerms.map((t) => (
            <li key={t.id} className="rounded-2xl bg-brand-tint p-3.5">
              <Link href={`/glossary#${t.id}`} className="font-bold text-ink no-underline hover:text-brand">
                {t.term}
              </Link>
              <p className="m-0 mt-1 text-[14px] text-ink-body">{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="m-0 text-[14px] text-ink-muted">
          ดูระดับและปัจจัยเสี่ยงของกองจริงได้ที่หน้ากองทุน แท็บ &quot;ความเสี่ยง&quot; · ระวังการชวนลงทุนที่ผิดปกติที่{" "}
          <Link href="/red-flags" className="font-semibold text-brand">
            สัญญาณเตือนกลโกง
          </Link>
        </p>
      </Section>

      <Section
        id="glossary"
        title="คำศัพท์"
        aside={
          <Link href="/glossary" className="text-[14.5px] font-bold text-brand underline-offset-4 hover:underline">
            ดูคลังศัพท์ทั้งหมด →
          </Link>
        }
      >
        <GlossarySearch />
        <p className="m-0 text-[14px] text-ink-muted">ในหน้ากองทุนและหน้าเทียบ แตะปุ่ม ? ข้างตัวเลขเพื่อดูความหมายได้ทันที ไม่ต้องออกจากหน้า</p>
      </Section>

      <Section id="articles" title="บทความและวิดีโอ">
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-4">
          {LEARN.map((g) => (
            <Chapter key={g.id} g={g} />
          ))}
        </ul>
        <p className="m-0 rounded-xl bg-brand-tint px-4 py-3 text-[14px] text-ink-body">
          ยังไม่มีวิดีโอ · บทเรียนในหน้านี้เป็นความรู้ทั่วไป แยกจากข่าวตลาด ติดตามข่าวและการเปลี่ยนแปลงได้ที่{" "}
          <Link href="/news" className="font-semibold text-brand">
            FinLens News Intelligence
          </Link>
        </p>
      </Section>

      <p className="m-0 text-[13.5px] text-ink-muted">{GENERAL_NOTE}</p>
    </AppShell>
  );
}
