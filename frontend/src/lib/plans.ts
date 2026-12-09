/**
 * Packages for the pricing page (brief checklist: Pricing รายเดือนและรายปี). Only the free plan has a
 * confirmed price (every feature the site had stays free). Paid prices are null until the company
 * confirms them and show as "รอยืนยัน". Browser-safe.
 */
export const PRICE_PENDING = "รอยืนยัน";

export type Billing = "monthly" | "yearly";
export type Plan = {
  id: "free" | "pro" | "indicator";
  name: string;
  forWho: string;
  /** baht; null = not confirmed */
  monthly: number | null;
  yearly: number | null;
  features: string[];
  /** where to learn more */
  href: string;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "ใช้ฟรี",
    forWho: "นักลงทุนทั่วไป",
    monthly: 0,
    yearly: 0,
    features: ["เทียบกองทุน", "ดูทีละกอง (Fund OneView)", "คำนวณเป็นบาท และ Fee X-Ray", "ถามน้อง Lensy (เข้าสู่ระบบด้วย LINE)", "ติดตามการลงทุน", "FinLens Academy"],
    href: "/funds",
  },
  {
    id: "pro",
    name: "Professional",
    forWho: "IC, Research Analyst และ Wealth Manager",
    monthly: null,
    yearly: null,
    features: ["ทุกอย่างในแพ็กเกจฟรี", "Research Watchlist พร้อม Export", "Evidence Report", "Advanced Indicator"],
    href: "/pro",
  },
  {
    id: "indicator",
    name: "Trinity Indicators",
    forWho: "ผู้ที่ต้องการเครื่องมือวิเคราะห์จากพาร์ตเนอร์",
    monthly: null,
    yearly: null,
    features: ["Trinity Ribbon", "Trinity MCDX", "รายละเอียดและสิทธิรอ Trinity ยืนยัน"],
    href: "/indicators",
  },
];

export function priceText(p: Plan, billing: Billing): string {
  const v = billing === "monthly" ? p.monthly : p.yearly;
  if (v === null) return PRICE_PENDING;
  if (v === 0) return "ฟรี";
  return `฿${v.toLocaleString("th-TH")} / ${billing === "monthly" ? "เดือน" : "ปี"}`;
}

/* ── Brief V2 §6: membership plans (proposal prices, not on sale) ──────────────────────────────
 * PLANS above is the first brief's set and is kept as it was (its test checks that no paid price is
 * shown before it is confirmed). The pricing page now shows MEMBER_PLANS: the four plans and monthly
 * prices the V2 brief gives, all labelled PROPOSAL_LABEL. Yearly prices are the brief's prototype
 * pricing table (12 × the monthly price). Trinity Indicators stay a separate entry (PLANS' "indicator"),
 * priced by Trinity. No payment is taken anywhere (lib/payments.ts). */

export const PROPOSAL_LABEL = "ราคาข้อเสนอ ยังไม่เปิดขาย";
export const RIGHTS_PENDING = "รายละเอียดสิทธิรอยืนยัน";
export const BY_CONTRACT = "ตามสัญญา";

export type MemberPlanId = "free" | "premium" | "professional" | "enterprise";
export type MemberPlan = {
  id: MemberPlanId;
  name: string;
  forWho: string;
  /** baht per month as the brief gives it; null = not given */
  monthly: number | null;
  /** "฿49,000+": the brief's price is a starting point */
  from?: boolean;
  /** baht per year (brief §6 prototype pricing: 12 × monthly); null = not given */
  yearly: number | null;
  /** what the plan gives; null = not confirmed (RIGHTS_PENDING) */
  features: string[] | null;
  note?: string;
};

export const MEMBER_PLANS: MemberPlan[] = [
  { id: "free", name: "Free", forWho: "นักลงทุนทั่วไป · ข้อมูลและเครื่องมือพื้นฐาน", monthly: 0, yearly: 0, features: PLANS[0].features },
  { id: "premium", name: "Premium", forWho: "นักลงทุนที่ต้องการความสามารถขั้นสูง", monthly: 2490, yearly: 29880, features: null },
  { id: "professional", name: "Professional", forWho: "ผู้ประกอบวิชาชีพ · คิดต่อคน", monthly: 4990, yearly: 59880, features: PLANS[1].features },
  {
    id: "enterprise",
    name: "Enterprise",
    forWho: "บริษัทและสถาบันการเงิน · ตามสัญญา",
    monthly: 49000,
    from: true,
    yearly: 588000,
    features: ["อย่างน้อยเท่าแพ็กเกจ Professional", `จำนวนผู้ใช้และสิทธิเพิ่มเติม${BY_CONTRACT}`],
    note: BY_CONTRACT,
  },
];

export function memberPriceText(p: MemberPlan, billing: Billing): string {
  const v = billing === "monthly" ? p.monthly : p.yearly;
  if (v === null) return PRICE_PENDING;
  if (v === 0) return "ฟรี";
  return `฿${v.toLocaleString("th-TH")}${p.from ? "+" : ""} / ${billing === "monthly" ? "เดือน" : "ปี"}`;
}

/** The rights table: one row per right, one cell per plan (true = included, null = not confirmed). */
export type RightCell = boolean | null | string;
export const RIGHTS: { label: string; cells: Record<MemberPlanId, RightCell> }[] = [
  ...PLANS[0].features.map((label) => ({ label, cells: { free: true, premium: null, professional: true, enterprise: true } as Record<MemberPlanId, RightCell> })),
  { label: "Research Watchlist พร้อม Export", cells: { free: false, premium: null, professional: true, enterprise: true } },
  { label: "Evidence Report", cells: { free: true, premium: null, professional: true, enterprise: true } },
  { label: "Advanced Indicator", cells: { free: false, premium: null, professional: true, enterprise: true } },
  { label: "จำนวนผู้ใช้", cells: { free: "1 คน", premium: null, professional: "คิดต่อคน", enterprise: BY_CONTRACT } },
];
