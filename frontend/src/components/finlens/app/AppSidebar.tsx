"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LINE_ADD_FRIEND_URL } from "@/components/brand/LineAddFriendButton";

type Item = { href: string; label: string; /** other paths that light this item up (e.g. a fund page under "ดูทีละกอง") */ also?: string[]; external?: boolean };
type Group = { title: string; items: Item[] };

/**
 * The app's left menu (desktop): every feature in four groups, so the top bar no longer has to fit
 * them all. Phones keep the bottom tab bar and the "more" menu (/menu).
 */
const GROUPS: Group[] = [
  {
    title: "เริ่มต้น",
    items: [
      { href: "/funds", label: "ศูนย์ข้อมูลกองทุน" },
      { href: "/explain", label: "ดูทีละกอง", also: ["/funds/"] },
      { href: "/compare", label: "เทียบกองทุน" },
      { href: "/calculator", label: "คำนวณเป็นบาท" },
    ],
  },
  {
    title: "ข้อมูลและเครื่องมือ",
    items: [
      { href: "/stocks", label: "ตลาด / หุ้น" },
      { href: "/news", label: "ข่าวและอัปเดต" },
      { href: "/watchlist", label: "Watchlist" },
      { href: "/indicators", label: "Indicator Store" },
      { href: "/chat", label: "ถาม Lensy" },
      { href: LINE_ADD_FRIEND_URL, label: "LINE Lensy", external: true },
    ],
  },
  {
    title: "เรียนรู้",
    items: [
      { href: "/learn", label: "ข้อมูลพื้นฐาน" },
      { href: "/glossary", label: "คำศัพท์" },
      { href: "/academy", label: "บทความ / Academy" },
      { href: "/checklist", label: "เช็กลิสต์ก่อนซื้อ" },
      { href: "/red-flags", label: "สัญญาณเตือนกลโกง" },
      { href: "/live", label: "Live" },
      { href: "/community", label: "Community" },
    ],
  },
  {
    title: "สมาชิกและองค์กร",
    items: [
      { href: "/pro", label: "Professional" },
      { href: "/pricing", label: "ราคาและสมาชิก", also: ["/signup", "/checkout"] },
      { href: "/account", label: "บัญชีของฉัน" },
      { href: "/partners", label: "Trinity / Partners" },
      { href: "/trust", label: "Trust Center" },
    ],
  },
];

export function AppSidebar() {
  const path = usePathname();
  const on = (it: Item) =>
    !it.external && (path === it.href || (it.href !== "/funds" && path.startsWith(`${it.href}/`)) || (it.also ?? []).some((p) => path === p || path.startsWith(p)));

  return (
    <nav aria-label="เมนูฟีเจอร์ทั้งหมด" className="sticky top-[68px] hidden h-[calc(100svh-68px)] w-[248px] shrink-0 overflow-y-auto border-r border-line px-4 py-6 [scrollbar-width:thin] lg:block">
      <div className="flex flex-col gap-6">
        {GROUPS.map((g) => (
          <div key={g.title} className="flex flex-col gap-1">
            <span className="px-3 pb-1 text-[12px] font-semibold tracking-[0.06em] text-ink-faint">{g.title}</span>
            {g.items.map((it) => {
              const active = on(it);
              const cls = `relative flex min-h-[40px] items-center rounded-btn px-3 text-[14px] no-underline transition duration-base ${
                active ? "bg-ink/[0.06] font-semibold text-ink" : "text-ink-body hover:bg-ink/[0.03] hover:text-ink"
              }`;
              return it.external ? (
                <a key={it.label} href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {it.label}
                  <span aria-hidden="true" className="ml-1 text-ink-faint">↗</span>
                </a>
              ) : (
                <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined} className={cls}>
                  {/* the current page: a short gold mark on the left */}
                  {active && <span aria-hidden="true" className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-gold" />}
                  {it.label}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
