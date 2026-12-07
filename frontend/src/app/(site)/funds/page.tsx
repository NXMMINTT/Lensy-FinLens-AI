import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { FeatureMenu } from "@/components/finlens/app/FeatureMenu";
import { MascotDecor } from "@/components/finlens/Decor";
import { Lensy } from "@/components/finlens/Lensy";
import { getVerifiedFunds } from "@/lib/funds";

import { StatusBadge } from "@/components/finlens/app/StatusBadge";
export const metadata: Metadata = {
  title: "เข้าใจกองทุน ก่อนตัดสินใจลงทุน | FinLens AI",
  description: "เทียบค่าธรรมเนียมแฝงของกองทุน ดูทีละกอง คำนวณเป็นบาท และถามน้อง Lensy ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

/** /funds: the fund hub. Most-used tools on top, following and the store next, learning at the bottom. */
export default function MenuPage() {
  const anySample = getVerifiedFunds().some((f) => f.meta.isSample);

  return (
    <AppShell sampleNote={anySample}>
      <header className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-navy px-6 py-7 text-white md:px-9 md:py-9">
        <div className="flex max-w-[640px] flex-col gap-2">
          <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#9FE3BF]">FinLens Fund Intelligence</span>
          <StatusBadge className="self-start" />
          <h1 className="m-0 text-[28px] font-bold leading-tight md:text-[40px]">เข้าใจกองทุน ก่อนตัดสินใจลงทุน</h1>
          <p className="m-0 opacity-90">เปรียบเทียบ คำนวณต้นทุน และตรวจสอบข้อมูลได้ในที่เดียว</p>
        </div>
        <span className="relative mr-4 max-sm:hidden">
          <Lensy pose="wave" size={130} />
          <MascotDecor light />
        </span>
      </header>

      <FeatureMenu />
    </AppShell>
  );
}
