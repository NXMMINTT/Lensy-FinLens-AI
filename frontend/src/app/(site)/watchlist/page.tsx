import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { WatchlistView } from "@/components/finlens/watchlist/WatchlistView";
import { fundDataStatus } from "@/lib/dataStatus";
import { annualCostIsEstimate, getVerifiedFunds, totalAnnualCostRate } from "@/lib/funds";
import type { WatchFund } from "@/lib/watchlist";

export const metadata: Metadata = {
  title: "ติดตามการลงทุน | FinLens AI",
  description: "กองทุนที่คุณติดตาม และข้อมูลที่เปลี่ยนไปตั้งแต่ครั้งล่าสุดที่ดู เก็บรายการไว้ในเบราว์เซอร์นี้เท่านั้น ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

export default function WatchlistPage() {
  const funds: WatchFund[] = getVerifiedFunds().map((f) => ({
    code: f.code,
    nameTh: f.nameTh.value ?? f.code,
    type: f.type.value,
    asOf: f.asOfDate.value,
    cost: totalAnnualCostRate(f),
    risk: f.riskLevel.value,
    estimate: annualCostIsEstimate(f),
    isSample: f.meta.isSample,
    statusLabel: fundDataStatus(f).label,
  }));

  return (
    <AppShell>
      <PageHeader
        label="ติดตามการลงทุน"
        title="วันนี้มีอะไรเปลี่ยนไป?"
        text="ข่าวและข้อมูลของกองทุนที่คุณติดตาม บอกเมื่อวันที่ของข้อมูล ต้นทุนต่อปีรวม หรือระดับความเสี่ยงเปลี่ยนจากครั้งล่าสุดที่ดู"
        pose="chart"
      />
      <WatchlistView funds={funds} />
      <p className="m-0 text-[13.5px] text-ink-muted">
        รายการที่ติดตามเก็บไว้ในเบราว์เซอร์นี้เท่านั้น ไม่ได้ส่งไปเก็บที่เซิร์ฟเวอร์ และไม่ผูกกับบัญชี LINE ล้างข้อมูลเบราว์เซอร์แล้วรายการจะหายไป · ข่าวของกองจะแสดงเมื่อเชื่อมแหล่งข่าวแล้ว
      </p>
    </AppShell>
  );
}
