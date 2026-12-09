/**
 * What each feature tells people before they use it (brief V2 §5: AI and risk disclosure per
 * feature). Each box says what the feature is, its limits and risk, and links its Trust Center
 * section. Payment (/checkout) and Community (/community) already show theirs on the page.
 * Browser-safe.
 */
import { PENDING, type Indicator } from "./indicators";

export type Disclosure = {
  title: string;
  /** one line shown while the box is closed (the full points open on click) */
  short?: string;
  points: string[];
  trustId: string;
};

export const AI_DISCLOSURE: Disclosure = {
  title: "ก่อนถาม: น้อง Lensy ใช้ AI อย่างไร",
  short: "AI อาจอธิบายผิดได้ · ไม่แนะนำซื้อขาย · อย่าพิมพ์ข้อมูลส่วนตัว",
  points: [
    "คำอธิบายบางส่วนเขียนโดย AI (Google Gemini) จากข้อมูลที่ทีมตรวจแล้วเท่านั้น และทุกคำตอบบอกที่มา",
    "ตัวเลขเงินคิดด้วยสูตรในระบบ ไม่ได้ให้ AI คิด ตัวเลขหุ้นบอกวันที่และที่มาของข้อมูลทุกครั้ง และไม่ใช่ราคาปัจจุบัน",
    "AI อาจอธิบายผิดได้ ควรตรวจกับเอกสารต้นทางที่แนบไว้ น้องไม่แนะนำให้ซื้อหรือขาย และไม่ทำนายราคา",
    "อย่าพิมพ์ข้อมูลส่วนตัว เช่น เลขบัญชีหรือเลขบัตรประชาชน ลงในคำถาม",
  ],
  trustId: "ai",
};

/** Before using an indicator: how to use it, its limits, its test results, and the risk. */
export function indicatorDisclosure(i: Indicator): Disclosure {
  return {
    title: "ก่อนใช้เครื่องมือนี้",
    points: [
      `วิธีใช้: ${i.howToUse ?? PENDING}`,
      `ข้อจำกัด: ${i.limitations ?? PENDING}`,
      `ผลทดสอบย้อนหลัง: ${i.backtest ?? PENDING}`,
      "ความเสี่ยง: Indicator คำนวณจากราคาในอดีต ไม่รับประกันผลในอนาคต สัญญาณอาจผิดได้ และไม่ใช่คำแนะนำการลงทุน",
    ],
    trustId: "risk",
  };
}

export const PARTNER_DISCLOSURE: Disclosure = {
  title: "ก่อนเชื่อมต่อกับพาร์ตเนอร์",
  points: [
    "พาร์ตเนอร์เป็นผู้ให้บริการแยกจาก FinLens เงื่อนไข ราคา และการดูแลข้อมูลของบริการนั้นเป็นของพาร์ตเนอร์",
    "FinLens จะแสดงบทบาท บริการ และผลประโยชน์ที่ได้รับตามสัญญาให้เห็นก่อนเชื่อมต่อทุกครั้ง",
    "FinLens ไม่ส่งข้อมูลของคุณให้พาร์ตเนอร์โดยไม่ขอความยินยอมก่อน และตอนนี้ยังไม่มีการเชื่อมต่อใด",
  ],
  trustId: "partner-disclosure",
};
