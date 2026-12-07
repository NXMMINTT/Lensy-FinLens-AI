import Link from "next/link";

import { Calculator, GitCompare, GraduationCap, MessageCircle, Newspaper, Search, Star } from "lucide-react";

import { StatusBadge } from "../app/StatusBadge";

const TOOLS = [
  { href: "/compare", label: "เทียบกองทุน", text: "เห็นความแตกต่างของต้นทุนและความเสี่ยง", Icon: GitCompare },
  { href: "/explain", label: "ดูทีละกอง", text: "NAV, TER และความเสี่ยงในหน้าเดียว", Icon: Search },
  { href: "/calculator", label: "คำนวณเป็นบาท", text: "ค่าธรรมเนียมกินผลตอบแทนไปเท่าไร", Icon: Calculator },
  { href: "/chat", label: "ถามน้อง Lensy", text: "คำตอบพร้อมที่มาของตัวเลข", Icon: MessageCircle },
];

/**
 * Homepage, brief V2 §4: what the visitor wants to do today comes first (tools), then news and
 * learning. Each card goes straight to the page; the news card carries that page's status.
 */
export function TodaySection() {
  return (
    <section aria-labelledby="today-title" className="px-5 pt-10 md:px-6 md:pt-14">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-4">
        <h2 id="today-title" className="m-0 text-[24px] font-bold md:text-[28px]">
          วันนี้อยากทำอะไร?
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
          {TOOLS.map(({ href, label, text, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full min-h-[120px] flex-col gap-2 rounded-2xl border border-line bg-surface p-4 text-ink no-underline transition hover:-translate-y-0.5 hover:border-brand"
              >
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <b className="text-[17px] leading-snug">{label}</b>
                <span className="text-[13.5px] leading-snug text-ink-muted">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="grid gap-3 md:grid-cols-3">
          <Link href="/news" className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-4 text-ink no-underline hover:border-brand">
            <span className="flex flex-wrap items-center gap-2 font-bold">
              <Newspaper size={18} className="text-brand" aria-hidden="true" /> ข่าวที่เกี่ยวข้อง <StatusBadge status="prototype" />
            </span>
            <span className="text-[13.5px] text-ink-muted">ยังไม่ได้เชื่อมแหล่งข่าว เมื่อเชื่อมแล้วข่าวจะผูกกับกองและหุ้นที่ติดตาม</span>
          </Link>
          <Link href="/watchlist" className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-4 text-ink no-underline hover:border-brand">
            <span className="flex items-center gap-2 font-bold">
              <Star size={18} className="text-brand" aria-hidden="true" /> สิ่งที่ติดตาม
            </span>
            <span className="text-[13.5px] text-ink-muted">ดูว่ากองที่ติดตามมีข้อมูลอะไรเปลี่ยนไปตั้งแต่ครั้งก่อน</span>
          </Link>
          <Link href="/academy" className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-4 text-ink no-underline hover:border-brand">
            <span className="flex items-center gap-2 font-bold">
              <GraduationCap size={18} className="text-brand" aria-hidden="true" /> ความรู้
            </span>
            <span className="text-[13.5px] text-ink-muted">บทเรียนสั้น ความเสี่ยง และคำศัพท์ แล้วลองใช้เครื่องมือต่อได้ทันที</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
