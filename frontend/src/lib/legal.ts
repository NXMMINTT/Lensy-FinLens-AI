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

export const COMMUNITY_SCOPE = "คุยได้: ความรู้การลงทุนทั่วไป วิธีอ่าน Factsheet ค่าธรรมเนียม ความเสี่ยง และการใช้เครื่องมือ FinLens · ไม่คุย: คำแนะนำซื้อขายรายตัว สัญญาณเทรด หรือการระดมเงิน";
