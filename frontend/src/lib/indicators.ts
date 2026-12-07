/**
 * Indicator Store (brief 07): the structure for selling partner indicators. Trinity has not confirmed
 * any product detail, price or right to sell, so every such field is null and the pages show
 * "รอ Trinity ยืนยัน". Fill a field only from what Trinity confirms in writing. Browser-safe.
 */
export const PENDING = "รอ Trinity ยืนยัน";

export type IndicatorStatus = "not-for-sale" | "trial" | "for-sale";
export const STATUS_LABEL: Record<IndicatorStatus, string> = { "not-for-sale": "ยังไม่เปิดจำหน่าย", trial: "เปิดทดลองใช้", "for-sale": "เปิดจำหน่าย" };

export type Indicator = {
  id: string;
  partner: "Trinity";
  /** the name as it has been presented before */
  name: string;
  status: IndicatorStatus;
  /** null = not confirmed by the partner */
  owner: string | null;
  summary: string | null;
  howToUse: string | null;
  sampleChartUrl: string | null;
  videoUrl: string | null;
  backtest: string | null;
  limitations: string | null;
  priceMonthly: number | null;
  priceYearly: number | null;
  license: string | null;
};

const unconfirmed = { owner: null, summary: null, howToUse: null, sampleChartUrl: null, videoUrl: null, backtest: null, limitations: null, priceMonthly: null, priceYearly: null, license: null };

export const INDICATORS: Indicator[] = [
  { id: "trinity-ribbon", partner: "Trinity", name: "Trinity Ribbon", status: "not-for-sale", ...unconfirmed },
  { id: "trinity-mcdx", partner: "Trinity", name: "Trinity MCDX", status: "not-for-sale", ...unconfirmed },
];

export function indicator(id: string): Indicator | undefined {
  return INDICATORS.find((i) => i.id === id);
}

/** The detail page's rows, in the brief's order: name, owner, how to use, chart, video, test results, limits, price, rights. */
export const DETAIL_ROWS: { key: keyof Indicator; label: string }[] = [
  { key: "owner", label: "เจ้าของผลิตภัณฑ์" },
  { key: "summary", label: "เครื่องมือนี้ทำอะไร" },
  { key: "howToUse", label: "วิธีใช้งาน" },
  { key: "sampleChartUrl", label: "กราฟตัวอย่าง" },
  { key: "videoUrl", label: "คลิปสอน" },
  { key: "backtest", label: "ผลทดสอบ" },
  { key: "limitations", label: "ข้อจำกัด" },
  { key: "priceMonthly", label: "ราคารายเดือน" },
  { key: "priceYearly", label: "ราคารายปี" },
  { key: "license", label: "เงื่อนไขสิทธิ" },
];

/**
 * Trinity rights check (brief V2 §7): an indicator may be offered (trial or sale) only once Trinity has
 * confirmed in writing who owns it, the licence FinLens sells under, and its price; using it still
 * needs the server's `indicators` right (lib/entitlement.ts). Until then the buttons stay off.
 */
export function canOffer(i: Indicator): boolean {
  return i.status !== "not-for-sale" && i.owner !== null && i.license !== null && i.priceMonthly !== null;
}
