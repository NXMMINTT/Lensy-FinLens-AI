/**
 * The site map of brief V2 (Master Sitemap, 5 groups) and what state each page is in, so the site
 * says plainly what works today and what does not yet:
 *   working   = Working Feature: works on real data now
 *   prototype = the page and its structure exist, but data, permission or payment is not connected
 *   roadmap   = planned; the page only says what will come and what it waits for
 * Browser-safe. Every page header shows its status from here (StatusBadge), the phone menu (/menu)
 * and the footer list these groups, and a test checks every href is a real page.
 */
export type PageStatus = "working" | "prototype" | "roadmap";

export const STATUS_LABEL: Record<PageStatus, { en: string; th: string; text: string }> = {
  working: { en: "Working Feature", th: "ใช้งานได้จริง", text: "ทำงานกับข้อมูลจริงแล้ว" },
  prototype: { en: "Prototype", th: "ต้นแบบ", text: "มีหน้าและโครงสร้างแล้ว แต่ยังไม่ได้เชื่อมข้อมูล สิทธิ หรือการชำระเงินจริง" },
  roadmap: { en: "Roadmap", th: "แผนงาน", text: "อยู่ในแผน รอข้อมูลหรือการอนุญาตก่อนเปิดใช้" },
};

export type SitePage = { href: string; label: string; status: PageStatus; /** shown in the menus (false = reached from another page) */ menu?: boolean };
export type SiteGroup = { id: string; title: string; audience?: "investor" | "professional"; pages: SitePage[] };

export const SITEMAP: SiteGroup[] = [
  {
    id: "data",
    title: "ข้อมูลและการลงทุน",
    audience: "investor",
    pages: [
      { href: "/funds", label: "ศูนย์ข้อมูลกองทุน", status: "working" },
      { href: "/explain", label: "ค้นหากองทุน", status: "working" },
      { href: "/funds/[code]", label: "รายละเอียดกองทุน", status: "working", menu: false },
      { href: "/compare", label: "เปรียบเทียบ", status: "working" },
      { href: "/calculator", label: "คำนวณเป็นบาท", status: "working" },
      { href: "/reference/[id]", label: "ข้อมูลอ้างอิงการลงทุน", status: "working", menu: false },
      { href: "/stocks", label: "สำรวจตลาดหุ้น", status: "prototype" },
      { href: "/stocks/[symbol]", label: "รายละเอียดหุ้น", status: "prototype", menu: false },
    ],
  },
  {
    id: "intelligence",
    title: "Intelligence",
    audience: "investor",
    pages: [
      { href: "/indicators", label: "Indicator Store", status: "prototype" },
      { href: "/indicators/[id]", label: "รายละเอียด Indicator", status: "prototype", menu: false },
      { href: "/news", label: "ข่าวสาร", status: "prototype" },
      { href: "/news/[id]", label: "รายละเอียดข่าว", status: "prototype", menu: false },
      { href: "/watchlist", label: "Watchlist", status: "working" },
      { href: "/chat", label: "Lensy AI", status: "working" },
    ],
  },
  {
    id: "learning",
    title: "Learning & Community",
    audience: "investor",
    pages: [
      { href: "/academy", label: "บทความ / Academy", status: "working" },
      { href: "/learn", label: "ข้อมูลพื้นฐาน", status: "working" },
      { href: "/learn/[id]", label: "บทเรียน", status: "working", menu: false },
      { href: "/glossary", label: "คำศัพท์", status: "working" },
      { href: "/checklist", label: "เช็กลิสต์ก่อนซื้อ", status: "working" },
      { href: "/red-flags", label: "สัญญาณเตือนกลโกง", status: "working" },
      { href: "/live", label: "Live", status: "prototype" },
      { href: "/community", label: "Community", status: "prototype" },
    ],
  },
  {
    id: "business",
    title: "Business & Membership",
    audience: "professional",
    pages: [
      { href: "/pro", label: "Professional", status: "working" },
      { href: "/pro/report", label: "Evidence Report", status: "working" },
      { href: "/pricing", label: "Pricing", status: "prototype" },
      { href: "/signup", label: "สมัครสมาชิก", status: "prototype" },
      { href: "/checkout", label: "Checkout", status: "prototype", menu: false },
      { href: "/account", label: "บัญชีสมาชิก", status: "working" },
      { href: "/partners", label: "Trinity & Partners", status: "roadmap" },
      { href: "/login", label: "เข้าสู่ระบบด้วย LINE", status: "working", menu: false },
    ],
  },
  {
    id: "legal",
    title: "Legal & Navigation",
    pages: [
      { href: "/trust", label: "Trust Center", status: "prototype" },
      { href: "/trust/[section]", label: "หมวดใน Trust Center", status: "prototype", menu: false },
      { href: "/privacy", label: "ความเป็นส่วนตัวและความเสี่ยง", status: "working" },
      { href: "/menu", label: "เมนูทั้งหมด", status: "working", menu: false },
    ],
  },
];

export const ALL_PAGES: SitePage[] = SITEMAP.flatMap((g) => g.pages);

/** "/funds/KFUS-A" matches "/funds/[code]"; the most specific (longest) pattern wins. */
export function pageFor(path: string): SitePage | undefined {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  const match = (pattern: string) => new RegExp(`^${pattern.replace(/\[[^\]]+\]/g, "[^/]+")}$`).test(clean);
  return ALL_PAGES.filter((p) => match(p.href)).sort((a, b) => b.href.length - a.href.length)[0];
}

export function statusOf(path: string): PageStatus | undefined {
  return pageFor(path)?.status;
}

/** Pages of the Business & Membership group: the Professional side of the one site. */
const PRO_PAGES = SITEMAP.filter((g) => g.audience === "professional").flatMap((g) => g.pages.map((p) => p.href));

export function isProfessionalPath(path: string): boolean {
  return PRO_PAGES.some((h) => !h.includes("[") && (path === h || path.startsWith(`${h}/`)));
}
