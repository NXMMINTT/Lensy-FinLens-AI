import {
  BookOpen,
  Calculator,
  ChartCandlestick,
  GitCompareArrows,
  MessageCircle,
  Newspaper,
  Search,
  ShieldAlert,
  SpellCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { LearnCard } from "../learn/LearnCard";

type Tile = { title: string; text: string; icon: LucideIcon; href: string };

/** What people use most: four big tiles at the top. */
const MAIN: Tile[] = [
  { title: "เทียบกองทุน", text: "เห็นความแตกต่าง", icon: GitCompareArrows, href: "/compare" },
  { title: "ดูทีละกอง", text: "เข้าใจข้อมูลเชิงลึก", icon: Search, href: "/explain" },
  { title: "คำนวณเป็นบาท", text: "รู้ผลกระทบของต้นทุน", icon: Calculator, href: "/calculator" },
  { title: "ถาม Lensy", text: "ตอบคำถามพร้อมหลักฐาน", icon: MessageCircle, href: "/chat" },
];

/** Learning: small links at the bottom (FinLens Academy). */
const LEARN_LINKS: Tile[] = [
  { title: "พื้นฐาน", text: "กองทุนคืออะไร เริ่มต้นอย่างไร", href: "/learn", icon: BookOpen },
  { title: "ความเสี่ยง", text: "ความผันผวนและปัจจัยเสี่ยง", href: "/academy#risk", icon: ShieldAlert },
  { title: "คำศัพท์", text: "NAV, TER และศัพท์อื่น ๆ", href: "/glossary", icon: SpellCheck },
  { title: "บทความ", text: "เรียนรู้แล้วลองใช้เครื่องมือ", href: "/academy#articles", icon: Newspaper },
  // brief V3 §3: Community sits under learning
  { title: "Community", text: "ห้องคุยกับนักลงทุนบน LINE", href: "/community", icon: Users },
];

/** Tools that were on this menu before: kept, as smaller links under the learning row. */
const MORE = [
  { title: "เช็กลิสต์ก่อนซื้อ", href: "/checklist" },
  { title: "สัญญาณเตือนกลโกง", href: "/red-flags" },
];

/** Thin line icon in a hairline circle; on hover the circle fills with the text colour (works in light and dark). */
function TileIcon({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" | "lg" }) {
  const box = { sm: "h-9 w-9", md: "h-12 w-12", lg: "h-14 w-14" }[size];
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border border-line text-ink transition duration-base group-hover:border-ink group-hover:bg-ink group-hover:text-surface ${box}`}
    >
      <Icon size={{ sm: 17, md: 21, lg: 24 }[size]} strokeWidth={1.5} />
    </span>
  );
}

const CARD = "group rounded-card border border-line bg-surface text-ink no-underline transition duration-base hover:border-ink/30";

export function FeatureMenu() {
  return (
    <nav aria-label="เมนูฟีเจอร์" className="flex flex-col gap-8">
      <section className="flex flex-col gap-3" aria-labelledby="todo-title">
        <h2 id="todo-title" className="m-0 text-[22px] font-bold">
          วันนี้อยากทำอะไร?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {MAIN.map((t) => (
            <Link key={t.href} href={t.href} className={`${CARD} flex items-center gap-4 p-5 lg:flex-col lg:items-start`}>
              <TileIcon icon={t.icon} size="lg" />
              <span className="flex min-w-0 flex-col gap-1">
                <b className="text-[18px] leading-snug">{t.title}</b>
                <span className="text-[14px] leading-snug text-ink-muted">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-[1.4fr_1fr] md:gap-4" aria-label="ติดตามและเครื่องมือ">
        <Link href="/watchlist" className={`${CARD} flex flex-col gap-1.5 bg-brand-soft p-5`}>
          <span className="text-[13px] font-bold uppercase tracking-wider text-ink-muted">ติดตามการลงทุน</span>
          <b className="text-[20px] leading-snug">วันนี้มีอะไรเปลี่ยนไป?</b>
          <span className="text-[14px] text-ink-body">ข่าวและข้อมูลของกองทุนที่คุณติดตาม</span>
        </Link>
        <Link href="/indicators" className={`${CARD} flex items-center gap-4 p-5`}>
          <TileIcon icon={ChartCandlestick} />
          <span className="flex flex-col gap-1">
            <b className="text-[18px] leading-snug">Indicator Store</b>
            <span className="text-[14px] text-ink-muted">เครื่องมือวิเคราะห์และผลิตภัณฑ์พาร์ตเนอร์</span>
          </span>
        </Link>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="learn-title">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="learn-title" className="m-0 text-[18px] font-bold">
            เรียนรู้เพิ่มเติม
          </h2>
          <Link href="/academy" className="text-[14px] font-bold text-brand underline-offset-4 hover:underline">
            FinLens Academy →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {LEARN_LINKS.map((t) => (
            <Link key={t.href} href={t.href} className={`${CARD} flex items-center gap-3 px-3 py-3`}>
              <TileIcon icon={t.icon} size="sm" />
              <span className="flex min-w-0 flex-col">
                <b className="text-[15px] leading-snug">{t.title}</b>
                <span className="text-[13px] leading-snug text-ink-muted">{t.text}</span>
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
