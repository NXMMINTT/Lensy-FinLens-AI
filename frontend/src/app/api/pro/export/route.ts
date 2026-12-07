/**
 * GET /api/pro/export -> the Research Watchlist as CSV, for Professional members only. The session
 * cookie is verified and the plan checked here on the server (lib/entitlement.ts) on every request.
 */
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { fundDataStatus } from "@/lib/dataStatus";
import { entitlementsFor, toCsv } from "@/lib/entitlement";
import { annualCostIsEstimate, getVerifiedFunds, totalAnnualCostRate } from "@/lib/funds";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  const access = entitlementsFor(session);
  if (!access.signedIn) return NextResponse.json({ error: "กรุณาเข้าสู่ระบบก่อนค่ะ" }, { status: 401 });
  if (!access.pro) return NextResponse.json({ error: "Export เปิดให้สมาชิก Professional เท่านั้น" }, { status: 403 });

  const rows = getVerifiedFunds().map((f) => {
    const cost = totalAnnualCostRate(f);
    return [
      f.code,
      f.nameTh.value ?? f.code,
      f.type.value,
      f.fees.ter.value,
      cost === null ? null : Number((cost * 100).toFixed(4)),
      cost !== null && annualCostIsEstimate(f) ? "ประมาณ" : "",
      f.riskLevel.value,
      f.asOfDate.value,
      f.meta.isSample ? "ข้อมูลตัวอย่าง" : fundDataStatus(f).label,
      f.meta.dataSource ?? f.meta.sourceFiles.map((s) => s.file).join(" | "),
    ];
  });
  const csv = toCsv(["code", "name", "type", "ter_pct", "total_cost_pct", "estimate", "risk_level", "as_of", "status", "source"], rows);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="finlens-research-watchlist.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
