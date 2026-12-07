import Link from "next/link";

import { BookOpen, ChartCandlestick, Newspaper, ShieldAlert, SpellCheck, Users } from "lucide-react";

import { LearnCard } from "../learn/LearnCard";
import { Lensy, type LensyPose } from "../Lensy";

type Tile = { title: string; text: string; pose: LensyPose; href: string };

/** What people use most: four big tiles at the top. */
const MAIN: Tile[] = [
  { title: "เทียบกองทุน", text: "เห็นความแตกต่าง", pose: "magnifier", href: "/compare" },
  { title: "ดูทีละกอง", text: "เข้าใจข้อมูลเชิงลึก", pose: "checklist", href: "/explain" },
  { title: "คำนวณเป็นบาท", text: "รู้ผลกระทบของต้นทุน", pose: "coins", href: "/calculator" },
  { title: "ถาม Lensy", text: "ตอบคำถามพร้อมหลักฐาน", pose: "idea", href: "/chat" },
];

/** Learning: small links at the bottom (FinLens Academy). */
const LEARN_LINKS = [
  { title: "พื้นฐาน", text: "กองทุนคืออะไร เริ่มต้นอย่างไร", href: "/learn", Icon: BookOpen },
  { title: "ความเสี่ยง", text: "ความผันผวนและปัจจัยเสี่ยง", href: "/academy#risk", Icon: ShieldAlert },
  { title: "คำศัพท์", text: "NAV, TER และศัพท์อื่น ๆ", href: "/glossary", Icon: SpellCheck },
  { title: "บทความ", text: "เรียนรู้แล้วลองใช้เครื่องมือ", href: "/academy#articles", Icon: Newspaper },
  // brief V3 §3: Community sits under learning
  { title: "Community", text: "ห้องคุยกับนักลงทุนบน LINE", href: "/community", Icon: Users },
];

/** Tools that were on this menu before: kept, as smaller links under the learning row. */
const MORE = [
  { title: "เช็กลิสต์ก่อนซื้อ", href: "/checklist" },
  { title: "สัญญาณเตือนกลโกง", href: "/red-flags" },
];

const CARD = "rounded-2xl border text-ink no-underline transition hover:-translate-y-0.5 hover:border-brand";

export function FeatureMenu() {
  return (
    <nav aria-label="เมนูฟีเจอร์" className="flex flex-col gap-8">
      <section className="flex flex-col gap-3" aria-labelledby="todo-title">
        <h2 id="todo-title" className="m-0 text-[22px] font-bold">
          วันนี้อยากทำอะไร?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {MAIN.map((t) => (
            <Link key={t.href} href={t.href} className={`${CARD} flex items-center gap-3 border-line bg-surface p-4 shadow-[0_4px_14px_rgba(20,46,34,.05)] lg:flex-col lg:items-start lg:p-5`}>
              <Lensy pose={t.pose} size={76} />
              <span className="flex flex-col gap-1">
                <b className="text-[19px] leading-snug">{t.title}</b>
                <span className="text-[14px] leading-snug text-ink-muted">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-[1.4fr_1fr] md:gap-4" aria-label="ติดตามและเครื่องมือ">
        <Link href="/watchlist" className={`${CARD} flex flex-col gap-1.5 border-brand/30 bg-brand-soft p-5`}>
          <span className="text-[13px] font-bold uppercase tracking-wider text-brand">ติดตามการลงทุน</span>
          <b className="text-[20px] leading-snug">วันนี้มีอะไรเปลี่ยนไป?</b>
          <span className="text-[14.5px] text-ink-body">ข่าวและข้อมูลของกองทุนที่คุณติดตาม</span>
        </Link>
        <Link href="/indicators" className={`${CARD} flex items-center gap-4 border-line bg-surface p-5`}>
          <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-white">
            <ChartCandlestick size={22} strokeWidth={1.9} />
          </span>
          <span className="flex flex-col gap-1">
            <b className="text-[19px] leading-snug">Indicator Store</b>
            <span className="text-[14px] text-ink-muted">เครื่องมือวิเคราะห์และผลิตภัณฑ์พาร์ตเนอร์</span>
          </span>
        </Link>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="learn-title">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="learn-title" className="m-0 text-[18px] font-bold">
            เรียนรู้เพิ่มเติม
          </h2>
          <Link href="/academy" className="text-[14.5px] font-bold text-brand underline-offset-4 hover:underline">
            FinLens Academy →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {LEARN_LINKS.map(({ title, text, href, Icon }) => (
            <Link key={href} href={href} className={`${CARD} flex items-center gap-3 border-line bg-surface px-3 py-3`}>
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon size={18} strokeWidth={1.9} />
              </span>
              <span className="flex min-w-0 flex-col">
                <b className="text-[15px] leading-snug">{title}</b>
                <span className="text-[12.5px] leading-snug text-ink-muted">{text}</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink-muted">
          เครื่องมือก่อนลงทุน:
          {MORE.map((m) => (
            <Link key={m.href} href={m.href} className="font-semibold text-brand underline-offset-4 hover:underline">
              {m.title}
            </Link>
          ))}
        </p>
        <LearnCard wide />
      </section>
    </nav>
  );
}
