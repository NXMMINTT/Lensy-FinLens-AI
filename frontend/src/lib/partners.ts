/**
 * Partner Gateway (brief V2: Trinity & Partners, status "รอยืนยัน"). Only what is known is filled in:
 * the partner's name and which FinLens parts it touches. Its role, services, the benefits under the
 * contract and how a visitor would connect stay null until the partner confirms them in writing, and
 * show as "รอยืนยัน". Nothing about a formula, a price or a right is assumed. Browser-safe.
 */
export const PARTNER_PENDING = "รอพาร์ตเนอร์ยืนยัน";

export type Partner = {
  id: string;
  name: string;
  /** FinLens pages that would show this partner's products */
  touches: { href: string; label: string }[];
  /** null = not confirmed */
  role: string | null;
  services: string | null;
  /** what FinLens or the partner gets under the contract (brief §5: ก่อนเชื่อมต่อ Trinity) */
  benefits: string | null;
  connect: string | null;
};

export const PARTNERS: Partner[] = [
  {
    id: "trinity",
    name: "Trinity",
    touches: [{ href: "/indicators", label: "Indicator Store" }],
    role: null,
    services: null,
    benefits: null,
    connect: null,
  },
];

/** The rows shown before anyone connects to a partner, in the brief's order. */
export const PARTNER_ROWS: { key: keyof Pick<Partner, "role" | "services" | "benefits" | "connect">; label: string }[] = [
  { key: "role", label: "บทบาทของผู้ให้บริการ" },
  { key: "services", label: "บริการที่ให้" },
  { key: "benefits", label: "ผลประโยชน์ตามสัญญา" },
  { key: "connect", label: "วิธีเชื่อมต่อ" },
];

/** A partner can be connected to only once every row is confirmed. */
export function canConnect(p: Partner): boolean {
  return PARTNER_ROWS.every((r) => p[r.key] !== null);
}
