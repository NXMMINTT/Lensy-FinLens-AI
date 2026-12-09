import type { Metadata } from "next";
import Link from "next/link";

import { BookCheck, ChartCandlestick, FileSearch, Sigma } from "lucide-react";

import { AppShell } from "@/components/finlens/app/AppShell";
import { ResearchWatchlist, type ProRow } from "@/components/finlens/pro/ResearchWatchlist";
import { fundDataStatus } from "@/lib/dataStatus";
import { cookies } from "next/headers";

import { entitlementsFor } from "@/lib/entitlement";
import { annualCostIsEstimate, getVerifiedFunds, totalAnnualCostRate } from "@/lib/funds";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

import { StatusBadge } from "@/components/finlens/app/StatusBadge";
export const metadata: Metadata = {
  title: "Professional Desk | FinLens AI",
  description: "หน้าจอสำหรับ IC, Research Analyst และ Wealth Manager ต้นทุนกองทุน ความเสี่ยง และหลักฐานจากเอกสาร ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

const MENU = [
  { title: "Research Assistant", text: "ถาม Lensy พร้อมเลขหน้าเอกสาร", href: "/chat", Icon: FileSearch },
  { title: "Fund Cost Analytics", text: "ต้นทุนทุกชั้นเทียบหลายกอง", href: "/compare", Icon: Sigma },
  { title: "Advanced Indicator", text: "เครื่องมือวิเคราะห์จากพาร์ตเนอร์", href: "/indicators", Icon: ChartCandlestick },
  { title: "Evidence Report", text: "ที่มาของตัวเลขทุกตัว แยกตามกอง พิมพ์ได้", href: "/pro/report", Icon: BookCheck },
];

/** Professional Desk (brief 09): gold marks the professional service. */
export default async function ProPage() {
  // the plan is checked on the server; /api/pro/export checks it again on every download
  const access = entitlementsFor(await verifySession((await cookies()).get(SESSION_COOKIE)?.value));
  const funds = getVerifiedFunds();
  const rows: ProRow[] = funds
    .map((f) => ({
      code: f.code,
      nameTh: f.nameTh.value ?? f.code,
      type: f.type.value,
      terPct: f.fees.ter.value,
      cost: totalAnnualCostRate(f),
      estimate: annualCostIsEstimate(f),
      risk: f.riskLevel.value,
      asOf: f.asOfDate.value,
      statusLabel: fundDataStatus(f).label,
      isSample: f.meta.isSample,
    }))
    .sort((a, b) => Number(a.isSample) - Number(b.isSample) || a.code.localeCompare(b.code));

  return (
    <AppShell>
      <header className="flex flex-col gap-2 rounded-2xl bg-navy p-6 text-white md:p-9">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-gold">Professional Workspace</span>
        <StatusBadge className="self-start" />
        <h1 className="m-0 text-[30px] font-bold leading-tight md:text-[40px]">Professional Desk</h1>
        <p className="m-0 opacity-90">สำหรับ IC, Research Analyst และ Wealth Manager</p>
        <span className="mt-1 h-1 w-16 rounded-full bg-gold" aria-hidden="true" />
      </header>

      <nav aria-label="เครื่องมือ Professional" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {MENU.map(({ title, text, href, Icon }) => (
          <Link key={title} href={href} className="flex flex-col gap-2 rounded-card border border-gold/40 bg-surface p-4 text-ink no-underline transition duration-base hover:-translate-y-0.5 hover:border-gold">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-gold-ink">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <b className="text-[16px] leading-snug">{title}</b>
            <span className="text-[13px] leading-snug text-ink-muted">{text}</span>
          </Link>
        ))}
      </nav>

      <ResearchWatchlist
        rows={rows}
        exportSlot={
          access.pro ? (
            // a file download from an API route, not a page: a plain link, never client-side navigation
            <a key="export" href="/api/pro/export" download className="inline-flex min-h-[44px] items-center rounded-full bg-gold px-5 font-bold text-obsidian no-underline hover:bg-gold-dark">
              Export CSV
            </a>
          ) : (
            <span key="locked" className="flex flex-col items-end gap-1 text-right">
              <span className="rounded-full bg-gold-soft px-3 py-1.5 text-[13px] font-semibold text-gold-ink">🔒 Export สำหรับสมาชิก Professional</span>
              {!access.signedIn && (
                <Link href="/login?next=/pro" className="text-[13px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  เข้าสู่ระบบด้วย LINE
                </Link>
              )}
            </span>
          )
        }
      />

      <section id="evidence" aria-labelledby="evidence-title" className="flex scroll-mt-24 flex-col gap-2 rounded-card border border-line bg-surface p-5 md:p-6">
        <span className="text-[13px] font-bold uppercase tracking-wider text-gold">Evidence Report</span>
        <h2 id="evidence-title" className="m-0 text-[20px] font-bold">
          ที่มาของตัวเลขทุกตัว
        </h2>
        <Link href="/pro/report" className="inline-flex min-h-[44px] items-center self-start rounded-full bg-gold px-5 font-bold text-obsidian no-underline hover:bg-gold-dark">
          เปิด Evidence Report
        </Link>
        <p className="m-0 text-ink-body">
          รายงานรวมค่า เลขหน้า เอกสาร วันที่ และสถานะของตัวเลขสำคัญทุกกอง พิมพ์หรือบันทึกเป็น PDF ได้ · ดูแหล่งข้อมูล ลิงก์ Factsheet สถานะ วันที่ และเลขหน้าของตัวเลขสำคัญได้ที่หน้ากองทุน แท็บ &quot;ที่มา&quot; (FinLens X-Ray) รายงานแบบดาวน์โหลด (Export CSV พร้อมแหล่งข้อมูลและสถานะ) {access.pro ? "เปิดให้คุณแล้ว" : "เปิดให้สมาชิก Professional"}
        </p>
      </section>

      <p className="m-0 text-[13.5px] text-ink-muted">
        ข้อมูลเพื่อประกอบการวิเคราะห์ ไม่ใช่คำแนะนำการลงทุน ผู้ประกอบวิชาชีพควรตรวจกับเอกสารต้นทางก่อนใช้ ·{" "}
        <Link href="/pricing" className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          แพ็กเกจ Professional
        </Link>
      </p>
    </AppShell>
  );
}
