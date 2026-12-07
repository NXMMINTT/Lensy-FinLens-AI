/**
 * Legal wording drafted for development (brief V2 §5): none of it is in force yet. Every block of it
 * on the site carries COMPLIANCE_DRAFT until the compliance team has checked it, including the SEC's
 * 2569 revisions on investment advice through media. Browser-safe.
 */
export const COMPLIANCE_DRAFT = "ร่าง — รอฝ่าย Compliance ตรวจ";

/** The version of COMMUNITY_RULES; every room in data/community/rooms.csv names it (rules_version). Raise it when the rules change. */
export const COMMUNITY_RULES_VERSION = "draft-1";

/** Community rules and scope, shown before anyone joins (brief V2 §5: ก่อนเข้าร่วม Community). */
export const COMMUNITY_RULES: string[] = [
  "ชุมชนมีไว้เพื่อการศึกษาและแลกเปลี่ยนประสบการณ์ ไม่ให้คำแนะนำการลงทุนเฉพาะบุคคล",
  "ห้ามชักชวนซื้อขายหลักทรัพย์ กองทุน หรือสินทรัพย์ใด และห้ามบอกว่าควรซื้อหรือขายตัวไหน",
  "ห้ามรับประกันหรืออวดผลตอบแทน และห้ามโฆษณาบริการบริหารเงินลงทุน",
  "ห้ามโพสต์ข้อมูลส่วนตัวของตนเองหรือผู้อื่น เช่น เลขบัญชี เลขบัตรประชาชน หรือเบอร์โทรศัพท์",
  "ตัวเลขที่ยกมาควรบอกที่มาและวันที่ของข้อมูล",
  "สุภาพต่อกัน ไม่โจมตีบุคคล ผู้ดูแลอาจลบข้อความหรือเชิญออกจากชุมชนเมื่อผิดกติกา",
];

/** Read before joining any room (brief V3 §10: a policy against investment scams). */
export const COMMUNITY_SCAM_WARNINGS: string[] = [
  "ผู้ดูแลและทีม FinLens จะไม่ทักแชตส่วนตัวเพื่อขอเงิน ชวนโอนเงิน ชวนลงทุน หรือขอรหัสผ่านและรหัส OTP",
  "FinLens ไม่มีห้อง VIP ส่งสัญญาณซื้อขาย และไม่รับบริหารเงินแทนใคร ถ้ามีคนอ้างชื่อ FinLens ให้ทำเช่นนั้น เป็นการหลอกลวง",
  "ระวังบัญชีที่ตั้งชื่อหรือรูปเหมือนผู้ดูแล ตรวจชื่อผู้ดูแลจากการ์ดห้องบนหน้านี้เท่านั้น",
  "ถ้ามีคนชวนลงทุนที่รับประกันผลตอบแทนหรือเร่งให้ตัดสินใจ อย่าโอนเงิน แจ้งผู้ดูแลห้อง และตรวจรายชื่อผู้ได้รับอนุญาตที่เว็บไซต์ ก.ล.ต.",
];

/** Said next to every join button: the rooms are not investment advice. */
export const COMMUNITY_NOT_ADVICE = "ข้อความในห้องชุมชนเป็นความเห็นของสมาชิก ไม่ใช่คำแนะนำการลงทุนจาก FinLens ตรวจข้อมูลกับเอกสารต้นทางก่อนตัดสินใจทุกครั้ง";

export const COMMUNITY_SCOPE = "คุยได้: ความรู้การลงทุนทั่วไป วิธีอ่าน Factsheet ค่าธรรมเนียม ความเสี่ยง และการใช้เครื่องมือ FinLens · ไม่คุย: คำแนะนำซื้อขายรายตัว สัญญาณเทรด หรือการระดมเงิน";
