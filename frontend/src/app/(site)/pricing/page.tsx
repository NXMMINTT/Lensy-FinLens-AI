import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { PricingPlans } from "@/components/finlens/pricing/PricingPlans";

export const metadata: Metadata = {
  title: "แพ็กเกจและราคา | FinLens AI",
  description: "แพ็กเกจ Free, Premium, Professional และ Enterprise พร้อมเปรียบเทียบสิทธิ ราคาข้อเสนอ ยังไม่เปิดขาย Trinity Indicators แยกราคา",
};

export default function PricingPage() {
  return (
    <AppShell>
      <PageHeader label="แพ็กเกจและราคา" title="ฟีเจอร์หลักใช้ได้ฟรี" mark="เลือกเพิ่มได้ตามงาน" text="เทียบกองทุน ดูทีละกอง คำนวณเป็นบาท และถามน้อง Lensy ใช้ฟรีเหมือนเดิม แพ็กเกจ Premium, Professional และ Enterprise เป็นราคาข้อเสนอ ยังไม่เปิดขาย" pose="coins" />
      <PricingPlans />
      <p className="m-0 text-[13.5px] text-ink-muted">ราคาและสิทธิทั้งหมดเป็นข้อเสนอสำหรับการแข่งขัน ยังไม่เปิดรับชำระเงินจริง ราคาที่ยังไม่กำหนดแสดงว่า &quot;รอยืนยัน&quot; · ไม่ใช่คำแนะนำการลงทุน</p>
    </AppShell>
  );
}
