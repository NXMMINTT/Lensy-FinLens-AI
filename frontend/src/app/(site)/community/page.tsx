import type { Metadata } from "next";
import Link from "next/link";

import { LineAddFriendButton, LINE_ADD_FRIEND_URL } from "@/components/brand/LineAddFriendButton";
import { CommunityCard } from "@/components/finlens/CommunityCard";
import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { LIVE_SESSIONS, upcoming } from "@/lib/live";

export const metadata: Metadata = {
  title: "Live & Community | FinLens AI",
  description: "สาธิตการใช้เครื่องมือ FinLens และชุมชนผู้ใช้งาน เพื่อการเรียนรู้ ไม่ใช่คำแนะนำการลงทุน",
};

/** The tools a live demo walks through: also a self-guided demo while no live is scheduled. */
const DEMOS = [
  { title: "เทียบกองทุน", text: "เลือก 2–4 กอง ดูตารางเทียบ และส่วนต่างค่าใช้จ่ายปีแรกเป็นบาท", href: "/compare" },
  { title: "ดูทีละกอง", text: "เปิด Fund OneView แล้วไล่แท็บ ค่าธรรมเนียม ความเสี่ยง และที่มา", href: "/explain" },
  { title: "Fee X-Ray", text: "เลื่อนผลตอบแทนและค่าใช้จ่ายที่สมมติ เห็นส่วนต่างจากการทบต้นทันที", href: "/calculator?cat=xray" },
  { title: "ถาม Lensy", text: "ถามต่อจากกองที่เปิดดูอยู่ คำตอบบอกเลขหน้าเอกสาร", href: "/chat" },
];

export const dynamic = "force-dynamic";

export default function CommunityPage() {
  const sessions = upcoming(LIVE_SESSIONS);
  const communityOpen = Boolean(process.env.NEXT_PUBLIC_LINE_COMMUNITY_URL?.trim()) || process.env.NODE_ENV !== "production";

  return (
    <AppShell>
      <PageHeader label="Live & Community" title="ดูการใช้เครื่องมือจริง" mark="แล้วเรียนรู้ไปด้วยกัน" text="สาธิตเครื่องมือ FinLens แบบสด และชุมชนฟรีสำหรับแลกเปลี่ยนประสบการณ์ เพื่อการเรียนรู้เท่านั้น" pose="laptop" />

      <section aria-labelledby="live-title" className="flex flex-col gap-3 rounded-[24px] border border-line bg-surface p-5 md:p-6">
        <span className="text-[13px] font-bold uppercase tracking-wider text-brand">Live</span>
        <h2 id="live-title" className="m-0 text-[22px] font-bold">
          ตาราง Live สาธิตเครื่องมือ
        </h2>
        {sessions.length === 0 ? (
          <div className="flex flex-col gap-3">
            <p className="m-0 text-ink-body">ยังไม่มีตาราง Live รอบถัดไป เพิ่มเพื่อน LINE ของน้อง Lensy เพื่อรับประกาศเมื่อมีรอบใหม่</p>
            {LINE_ADD_FRIEND_URL !== "#" && <LineAddFriendButton label="เพิ่มเพื่อน LINE รับประกาศ" className="self-start" />}
          </div>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {sessions.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line p-3.5">
                <span className="flex flex-col">
                  <b className="text-ink">{s.title}</b>
                  <span className="text-[13.5px] text-ink-muted">
                    {new Date(s.startsAt).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Bangkok" })} · {s.host}
                  </span>
                </span>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-brand">
                  ดู Live ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="demo-title" className="flex flex-col gap-3">
        <h2 id="demo-title" className="m-0 text-[20px] font-bold">
          ลองตามเองได้เลย
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {DEMOS.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="flex h-full flex-col gap-1.5 rounded-[20px] border border-line bg-surface p-4 text-ink no-underline transition hover:border-brand">
                <b className="text-[16.5px]">{d.title}</b>
                <span className="text-[14px] text-ink-muted">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {communityOpen ? <CommunityCard /> : <p className="m-0 rounded-2xl border border-line bg-surface p-5 text-ink-body">ชุมชน LINE ของ FinLens ยังไม่เปิด จะประกาศผ่าน LINE ของน้อง Lensy</p>}

      <p className="m-0 text-[13.5px] text-ink-muted">Live และชุมชนมีไว้เพื่อการศึกษา ไม่ให้คำแนะนำการลงทุนเฉพาะบุคคล ไม่ชักชวนซื้อขาย และไม่รับประกันผลตอบแทน</p>
    </AppShell>
  );
}
