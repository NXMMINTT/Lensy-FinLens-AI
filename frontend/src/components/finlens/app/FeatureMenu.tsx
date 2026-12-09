import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChartCandlestick,
  ChevronRight,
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

type Tile = { title: string; text: string; icon: LucideIcon; href: string };

/** What people use most: four big tiles at the top. */
const MAIN: Tile[] = [
  { title: "เทียบกองทุน", text: "เห็นความแตกต่าง", icon: GitCompareArrows, href: "/compare" },
  { title: "ดูทีละกอง", text: "เข้าใจข้อมูลเชิงลึก", icon: Search, href: "/explain" },
  { title: "คำนวณเป็นบาท", text: "รู้ผลกระทบของต้นทุน", icon: Calculator, href: "/calculator" },
  { title: "ถาม Lensy", text: "ตอบคำถามพร้อมหลักฐาน", icon: MessageCircle, href: "/chat" },
];

/** Following: a short list in one panel. */
const FOLLOW: Tile[] = [
  { title: "วันนี้มีอะไรเปลี่ยนไป?", text: "ข่าวและข้อมูลของกองทุนที่คุณติดตาม", icon: Newspaper, href: "/watchlist" },
  { title: "Indicator Store", text: "เครื่องมือวิเคราะห์และผลิตภัณฑ์พาร์ตเนอร์", icon: ChartCandlestick, href: "/indicators" },
];

/** Learning: a quiet row of icons at the bottom (FinLens Academy). */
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
  const box = { sm: "h-10 w-10", md: "h-11 w-11", lg: "h-14 w-14" }[size];
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border border-line text-ink transition duration-base group-hover:border-ink group-hover:bg-ink group-hover:text-surface ${box}`}
    >
      <Icon size={{ sm: 18, md: 20, lg: 24 }[size]} strokeWidth={1.5} />
    </span>
  );
}

function SectionTitle({ id, children, aside }: { id: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id={id} className="m-0 text-[20px] font-bold">
        {children}
      </h2>
      {aside}
    </div>
  );
}

/**
 * The fund hub menu, three levels of weight (IT brief): the four most-used tools as big tiles,
 * following as a list in one panel, and learning as a quiet row of icons at the bottom.
 */
export function FeatureMenu() {
  return (
    <nav aria-label="เมนูฟีเจอร์" className="flex flex-col gap-10">
      <section className="flex flex-col gap-4" aria-labelledby="todo-title">
        <SectionTitle id="todo-title">วันนี้อยากทำอะไร?</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
          {MAIN.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex items-center gap-5 rounded-card border border-line bg-surface p-5 text-ink no-underline transition duration-base hover:border-ink/30 md:p-6"
            >
              <TileIcon icon={t.icon} size="lg" />
              <span className="flex min-w-0 flex-col gap-1">
                <b className="text-[20px] leading-snug">{t.title}</b>
                <span className="text-[14px] leading-snug text-ink-muted">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="follow-title">
        <SectionTitle id="follow-title">ติดตามการลงทุน</SectionTitle>
        <ul className="m-0 list-none divide-y divide-line overflow-hidden rounded-card border border-line bg-surface p-0">
          {FOLLOW.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="group flex items-center gap-4 px-5 py-4 text-ink no-underline transition duration-base hover:bg-ink/[0.03]">
                <TileIcon icon={t.icon} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <b className="text-[16px] leading-snug">{t.title}</b>
                  <span className="text-[14px] leading-snug text-ink-muted">{t.text}</span>
                </span>
                <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-ink-faint transition duration-base group-hover:translate-x-0.5 group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="learn-title">
        <SectionTitle
          id="learn-title"
          aside={
            <Link
              href="/academy"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line py-1 pl-4 pr-1.5 text-[14px] font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink"
            >
              FinLens Academy
              <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/[0.06] transition duration-base group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-surface">
                <ArrowRight size={15} />
              </span>
            </Link>
          }
        >
          เรียนรู้เพิ่มเติม
        </SectionTitle>
        <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:grid-cols-5">
          {LEARN_LINKS.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                title={t.text}
                className="group flex flex-col items-center gap-2 rounded-card px-2 py-3 text-center text-[14px] font-semibold text-ink-body no-underline transition duration-base hover:text-ink"
              >
                <TileIcon icon={t.icon} size="sm" />
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 flex flex-wrap justify-center gap-x-4 gap-y-1 border-t border-line pt-4 text-[14px] text-ink-muted">
          เครื่องมือก่อนลงทุน:
          {MORE.map((m) => (
            <Link key={m.href} href={m.href} className="font-semibold text-ink-body underline-offset-4 hover:text-ink hover:underline">
              {m.title}
            </Link>
          ))}
        </p>
      </section>
    </nav>
  );
}
