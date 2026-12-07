import type { Metadata } from "next";

import { AppShell } from "@/components/finlens/app/AppShell";
import { IconRail, type RailItem } from "@/components/finlens/app/IconRail";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { FeeXRayCalc } from "@/components/finlens/calculator/FeeXRayCalc";
import { RateCalc, type RateRow } from "@/components/finlens/calculator/RateCalc";
import { CompareTool } from "@/components/finlens/compare/CompareTool";
import { pickInitialCodes, toCompareFund } from "@/lib/compare";
import { getVerifiedFunds } from "@/lib/funds";
import { RATE_ITEMS } from "@/lib/rateCalc";
import { REFERENCE, refItem } from "@/lib/reference";

export const metadata: Metadata = {
  title: "คำนวณเป็นบาท | FinLens AI",
  description:
    "คำนวณว่าค่าธรรมเนียมกองทุนกินเงินไปกี่บาท หรือเงินฝากและพันธบัตรให้ดอกเบี้ยประมาณกี่บาท ปรับเงินและจำนวนปีได้ ข้อมูลเพื่อความเข้าใจ ไม่ใช่คำแนะนำการลงทุน",
};

const CALC_HINT: Record<number, string> = { 1: "ดอกเบี้ยเงินฝากได้กี่บาท", 2: "ดอกเบี้ยพันธบัตรได้กี่บาท" };

export default async function CalculatorPage({ searchParams }: { searchParams: Promise<{ funds?: string; cat?: string; fund?: string }> }) {
  const { funds: fundsParam, cat: catParam, fund: fundParam } = await searchParams;
  // Fee X-Ray: set the yearly cost yourself (brief 04); ?fund=CODE starts it at that fund's total
  const xray = catParam === "xray";
  const funds = getVerifiedFunds().map(toCompareFund);
  // deposits and bonds: a rate turns into baht (preset rates only from topics whose figures may be shown)
  const groups = REFERENCE.filter((c) => c.num in CALC_HINT);
  const cat = groups.find((c) => String(c.num) === catParam);

  const xrayFund = (() => {
    const f = fundParam ? funds.find((x) => x.code.toUpperCase() === fundParam.trim().toUpperCase()) : undefined;
    return f && f.annualCostRate !== null ? { code: f.code, nameTh: f.nameTh, costPct: f.annualCostRate * 100, isEstimate: f.costIsEstimate } : null;
  })();

  const items: RailItem[] = [
    { key: "funds", label: "กองทุน", hint: "ค่าธรรมเนียมกินเงินไปกี่บาท", count: funds.length, href: "/calculator" },
    { key: "xray", label: "Fee X-Ray", hint: "กำหนดค่าใช้จ่ายเอง เห็นผลทันที", count: 1, href: "/calculator?cat=xray" },
    ...groups.map((c) => ({
      key: String(c.num),
      label: c.title,
      hint: CALC_HINT[c.num] ?? "ได้ผลตอบแทนประมาณกี่บาท",
      count: 1,
      href: `/calculator?cat=${c.num}`,
    })),
  ];

  const rows: RateRow[] = cat
    ? RATE_ITEMS.filter((r) => r.group === cat.num && refItem(r.topic)?.showFigures).map((r, i) => {
        const t = refItem(r.topic)!;
        return { key: `${r.topic}-${i}`, topic: r.topic, label: r.label, ratePct: r.ratePct, compound: r.compound, note: r.note, asOf: t.asOf, status: t.status };
      })
    : [];

  return (
    <AppShell sampleNote={!cat && !xray && funds.some((f) => f.isSample)}>
      <PageHeader
        label="คำนวณเป็นบาท"
        title={xray ? "Fee X-Ray Calculator" : cat ? `${cat.title}ให้ผลตอบแทน` : "ค่าธรรมเนียมกินเงินไป"}
        mark={xray ? undefined : "กี่บาท"}
        text={
          xray
            ? "ปรับเงินลงทุน ระยะเวลา ผลตอบแทน และค่าใช้จ่ายที่สมมติ แล้วเห็นผลทันที แยกค่าใช้จ่ายที่ถูกหักจริงออกจากผลตอบแทนที่เสียไปจากการทบต้น คำนวณด้วยสูตร ไม่ได้ให้ AI คิดตัวเลข"
            : cat
            ? "ใส่เงิน จำนวนปี และอัตราที่ได้รับจริง แล้วดูว่าได้ดอกเบี้ยหรือผลตอบแทนประมาณกี่บาท คำนวณด้วยสูตร ไม่ได้ให้ AI คิดตัวเลข"
            : "ปรับเงินลงทุน จำนวนปี และผลตอบแทนสมมติ แล้วดูว่าค่าใช้จ่ายทุกชั้นรวมกันเป็นเงินเท่าไหร่ คำนวณด้วยสูตร ไม่ได้ให้ AI คิดตัวเลข"
        }
        pose="coins"
      />

      <IconRail label="คำนวณอะไร" items={items} active={xray ? "xray" : cat ? String(cat.num) : "funds"} />

      {xray ? (
        <FeeXRayCalc fund={xrayFund} />
      ) : !cat ? (
        funds.length === 0 ? (
          <p className="m-0 rounded-2xl border border-line bg-surface p-6">ยังไม่มีข้อมูลกองทุนที่ตรวจแล้วค่ะ</p>
        ) : (
          <CompareTool funds={funds} initialCodes={fundsParam ? pickInitialCodes(funds, fundsParam, 1) : []} mode="money" />
        )
      ) : (
        <RateCalc rows={rows} compoundByDefault={cat.num === 1} topicsHref={`/explain?cat=${cat.num}`} />
      )}
    </AppShell>
  );
}
