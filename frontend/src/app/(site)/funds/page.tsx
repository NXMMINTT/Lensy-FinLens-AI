import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { FeatureMenu } from "@/components/finlens/app/FeatureMenu";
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
      {/* banner: the one place on this page with a glow (theme v5), faint lens rings on the right */}
      <header className="theme-dark hero-glow relative isolate flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-card border border-gold/20 px-6 py-8 text-ink md:px-10 md:py-11">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-cloud/10 max-sm:hidden" />
        <span aria-hidden="true" className="pointer-events-none absolute -right-8 top-1/2 -z-10 h-[220px] w-[220px] -translate-y-1/2 rounded-full border border-cloud/[0.07] max-sm:hidden" />
        <div className="flex max-w-[640px] flex-col gap-2.5">
          <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold">FinLens Fund Intelligence</span>
          <StatusBadge className="self-start" />
          <h1 className="m-0 text-[28px] font-bold leading-tight md:text-[32px]">
            <span className="whitespace-nowrap">เข้าใจกองทุน</span> <span className="whitespace-nowrap">ก่อนตัดสินใจลงทุน</span>
          </h1>
          <p className="m-0 text-ink-muted">เปรียบเทียบ คำนวณต้นทุน และตรวจสอบข้อมูลได้ในที่เดียว</p>
        </div>
      </header>

      <FeatureMenu />
    </AppShell>
  );
}
