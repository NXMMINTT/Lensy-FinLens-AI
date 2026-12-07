import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { PricingPlans } from "@/components/finlens/pricing/PricingPlans";

export const metadata: Metadata = {
  title: "แพ็กเกจและราคา | FinLens AI",
  description: "ฟีเจอร์หลักของ FinLens ใช้ได้ฟรี แพ็กเกจ Professional และ Trinity Indicators รายเดือนและรายปี ราคารอยืนยัน",
};

export default function PricingPage() {
  return (
    <AppShell>
      <PageHeader label="แพ็กเกจและราคา" title="ฟีเจอร์หลักใช้ได้ฟรี" mark="เลือกเพิ่มได้ตามงาน" text="เทียบกองทุน ดูทีละกอง คำนวณเป็นบาท และถามน้อง Lensy ใช้ฟรีเหมือนเดิม แพ็กเกจสำหรับมืออาชีพและเครื่องมือพาร์ตเนอร์มีทั้งรายเดือนและรายปี" pose="coins" />
      <PricingPlans />
      <p className="m-0 text-[13.5px] text-ink-muted">ราคาแพ็กเกจที่ยังไม่ประกาศจะแสดงว่า &quot;รอยืนยัน&quot; และยังไม่เปิดให้ชำระเงิน · ไม่ใช่คำแนะนำการลงทุน</p>
    </AppShell>
  );
}
