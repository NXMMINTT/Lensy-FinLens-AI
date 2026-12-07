import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { CommunityJoin } from "@/components/finlens/community/CommunityJoin";
import { LIVE_SESSIONS, upcoming } from "@/lib/live";

export const metadata: Metadata = {
  title: "Community | FinLens AI",
  description: "ชุมชนผู้ใช้ FinLens เพื่อแลกเปลี่ยนความรู้ กติกาและขอบเขตเนื้อหาก่อนเข้าร่วม ไม่ใช่คำแนะนำการลงทุน",
};

export const dynamic = "force-dynamic";

/**
 * Community (brief V2 §4: what joining gives you, then the rules and the room). The rules and scope
 * come before the LINE link (§5). Live demos moved to /live; the next session is linked from here. The CommunityCard
 * (on the fund pages) leads here, to the rules.
 */
export default function CommunityPage() {
  const next = upcoming(LIVE_SESSIONS)[0];
  const url = process.env.NEXT_PUBLIC_LINE_COMMUNITY_URL?.trim() || "";

  return (
    <AppShell>
      <PageHeader label="Community" title="ลงทุนแนวเดียวกัน" mark="เรียนรู้ไปด้วยกัน" text="ชุมชนฟรีสำหรับแลกเปลี่ยนประสบการณ์ เรื่องค่าธรรมเนียม ความเสี่ยง และการใช้เครื่องมือ อ่านกติกาก่อนเข้าร่วม" pose="heart" />

      <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-3" aria-label="ประโยชน์ของการเข้าร่วม">
        {[
          ["ถามคนที่ใช้จริง", "แลกเปลี่ยนวิธีอ่าน Factsheet และใช้เครื่องมือ"],
          ["รับประกาศ Live", "รู้ก่อนเมื่อมีรอบสาธิตเครื่องมือใหม่"],
          ["ข้อมูลที่ตรวจสอบได้", "คุยด้วยตัวเลขที่บอกที่มาและวันที่"],
        ].map(([t, d]) => (
          <li key={t} className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-4">
            <b className="text-ink">{t}</b>
            <span className="text-[14px] text-ink-muted">{d}</span>
          </li>
        ))}
      </ul>

      <CommunityJoin url={url} />

      <p className="m-0 rounded-2xl border border-line bg-surface p-4 text-[14.5px] text-ink-body">
        {next ? `Live รอบถัดไป: ${next.title}` : "ยังไม่มีตาราง Live รอบถัดไป"} ·{" "}
        <Link href="/live" className="font-semibold text-brand">
          ดูหน้า Live
        </Link>
      </p>

      <p className="m-0 text-[13.5px] text-ink-muted">ชุมชนมีไว้เพื่อการศึกษา ไม่ให้คำแนะนำการลงทุนเฉพาะบุคคล ไม่ชักชวนซื้อขาย และไม่รับประกันผลตอบแทน</p>
    </AppShell>
  );
}
