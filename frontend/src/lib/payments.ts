/**
 * Payments are switched off (brief V2 §6 and checklist 27: "ปิดการรับชำระเงินจริงจนกว่าจะพร้อม").
 * There is no payment provider, no card form and no API route that takes money. Signup and Checkout
 * are demonstrations: they collect no personal data and save nothing. A test keeps this false and
 * checks that no payment SDK or card field has been added. Browser-safe.
 */
export const PAYMENTS_ENABLED = false as const;

export const PAYMENTS_OFF = "ปิดการรับชำระเงิน · หน้าสาธิต ยังไม่เปิดขาย";

/** What Checkout must show before any payment (brief V2 §5: ก่อนชำระเงิน). null = not confirmed yet. */
export const BILLING_TERMS: { key: string; label: string; value: string | null }[] = [
  { key: "vat", label: "ภาษีมูลค่าเพิ่ม", value: null },
  { key: "renewal", label: "การต่ออายุ", value: null },
  { key: "cancel", label: "การยกเลิก", value: null },
  { key: "refund", label: "การคืนเงิน", value: null },
];

/** Account types offered at signup (brief V2 §4: Signup → ประเภทบัญชี). */
export const ACCOUNT_TYPES = [
  { id: "investor", label: "นักลงทุน", text: "ใช้ข้อมูลและเครื่องมือสำหรับตัวเอง" },
  { id: "professional", label: "ผู้ประกอบวิชาชีพ", text: "IC, Research Analyst, Wealth Manager · คิดต่อคน" },
  { id: "enterprise", label: "บริษัทหรือสถาบันการเงิน", text: "หลายผู้ใช้ · ตามสัญญา" },
] as const;

/** Signup consents, kept apart as the brief asks: two required, marketing optional and unticked. */
export const SIGNUP_CONSENTS = [
  { id: "terms", label: "ยอมรับข้อกำหนดการใช้บริการ (Terms of Service)", href: "/trust/terms", required: true },
  { id: "privacy", label: "รับทราบประกาศความเป็นส่วนตัว (Privacy Notice)", href: "/trust/privacy", required: true },
  { id: "marketing", label: "ยินยอมรับข่าวสารและข้อเสนอทางการตลาด (ไม่บังคับ)", href: "/trust/privacy", required: false },
] as const;
