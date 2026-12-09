import {
  BookOpen,
  Calculator,
  GitCompareArrows,
  ListChecks,
  MessageCircle,
  Search,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { LearnCard } from "../learn/LearnCard";

type Tile = { title: string; text: string; icon: LucideIcon; href: string };

/** The core of FinLens: big tiles. */
const MAIN: Tile[] = [
  { title: "เทียบกองทุน", text: "ค่าใช้จ่ายทุกชั้นของหลายกองเคียงกัน", icon: GitCompareArrows, href: "/compare" },
  { title: "ดูทีละกอง", text: "ค่าใช้จ่าย ซ่อนอยู่หน้าไหน เสี่ยงเรื่องไหน", icon: Search, href: "/explain" },
  { title: "เสียค่าธรรมเนียมไปกี่บาท", text: "คำนวณเป็นเงิน ตามจำนวนปีที่ถือ", icon: Calculator, href: "/calculator" },
  { title: "ถามน้อง Lensy", text: "ศัพท์และเรื่องการเงิน ถามได้เลย", icon: MessageCircle, href: "/chat" },
];

/** Background reading: small tiles. */
const LEARN: Tile[] = [
  { title: "คลังศัพท์กองทุน", text: "TER ฟีดเดอร์ ค่าเงิน อธิบายง่าย ๆ", icon: BookOpen, href: "/glossary" },
  { title: "เช็กลิสต์ก่อนซื้อ", text: "ต้องเปิดดูอะไรในเอกสารบ้าง", icon: ListChecks, href: "/checklist" },
  { title: "สัญญาณเตือนกลโกง", text: "เช็กอะไรบ้างก่อนโอนเงินลงทุน", icon: ShieldAlert, href: "/red-flags" },
];

function GroupTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="m-0 text-[18px] font-bold">{children}</h2>
      {aside}
    </div>
  );
}

/** Thin line icon in a hairline circle; on hover the circle fills with the text colour (works in light and dark). */
function TileIcon({ icon: Icon, big = false }: { icon: LucideIcon; big?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border border-line text-ink transition duration-base group-hover:border-ink group-hover:bg-ink group-hover:text-surface ${
        big ? "h-14 w-14" : "h-11 w-11"
      }`}
    >
      <Icon size={big ? 24 : 19} strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

const CARD = "group flex items-center gap-4 rounded-card border border-line bg-surface text-ink no-underline transition duration-base hover:border-ink/30";

export function FeatureMenu() {
  return (
    <nav aria-label="เมนูฟีเจอร์" className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        <GroupTitle>ใช้งานหลัก</GroupTitle>
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
          {MAIN.map((t) => (
            <Link key={t.href} href={t.href} className={`${CARD} p-5`}>
              <TileIcon icon={t.icon} big />
              <span className="flex min-w-0 flex-col gap-1">
                <b className="text-[18px] leading-snug">{t.title}</b>
                <span className="text-[14px] leading-snug text-ink-muted">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <GroupTitle>ความรู้ก่อนลงทุน</GroupTitle>
        <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
          {LEARN.map((t) => (
            <Link key={t.href} href={t.href} className={`${CARD} px-4 py-3.5`}>
              <TileIcon icon={t.icon} />
              <span className="flex min-w-0 flex-col">
                <b className="text-[16px] leading-snug">{t.title}</b>
                <span className="text-[13px] leading-snug text-ink-muted">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
        <LearnCard wide />
      </section>
    </nav>
  );
}
