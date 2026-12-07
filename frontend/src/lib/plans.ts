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
