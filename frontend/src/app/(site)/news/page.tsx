import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { NewsFeed } from "@/components/finlens/news/NewsFeed";
import { getFund } from "@/lib/funds";
import { NEWS } from "@/lib/news";

export const metadata: Metadata = {
  title: "FinLens News Intelligence | FinLens AI",
  description: "ข่าวและการเปลี่ยนแปลงตามสินทรัพย์ที่คุณติดตาม ทุกข่าวบอกแหล่งที่มา เวลาเผยแพร่ และสิทธิการใช้งาน ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ fund?: string }> }) {
  const { fund } = await searchParams;
  const f = fund ? getFund(fund) : undefined;

  return (
    <AppShell>
      <PageHeader label="FinLens News Intelligence" title="ติดตามเฉพาะข้อมูล" mark="ที่เกี่ยวข้องกับคุณ" text="ข่าวตามสินทรัพย์ที่ติดตาม พร้อมสิ่งที่ต้องรู้ ลิงก์เอกสารต้นทาง และให้น้อง Lensy อธิบายต่อได้" pose="chart" />
      <NewsFeed items={NEWS} fund={f?.code ?? null} />
      <p className="m-0 text-[13.5px] text-ink-muted">ข่าวจริงต้องมีแหล่งที่มา เวลาเผยแพร่ และสิทธิการใช้งาน · ข่าวเป็นข้อมูลประกอบความเข้าใจ ไม่ใช่คำแนะนำการลงทุน · บทเรียนอยู่แยกที่ FinLens Academy</p>
    </AppShell>
  );
}
