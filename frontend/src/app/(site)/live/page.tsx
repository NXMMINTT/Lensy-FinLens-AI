import type { Metadata } from "next";
import Link from "next/link";

import { LineAddFriendButton, LINE_ADD_FRIEND_URL } from "@/components/brand/LineAddFriendButton";
import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { EmptyState } from "@/components/finlens/app/States";
import { LIVE_SESSIONS, upcoming } from "@/lib/live";

export const metadata: Metadata = {
  title: "Live | FinLens AI",
  description: "สาธิตการใช้เครื่องมือ FinLens แบบสด บทเรียน และวิธีใช้เครื่องมือ เพื่อการเรียนรู้ ไม่ใช่คำแนะนำการลงทุน",
};

/** The tools a live demo walks through: also a self-guided demo while no live is scheduled. */
const DEMOS = [
  { title: "เทียบกองทุน", text: "เลือก 2–4 กอง ดูตารางเทียบ และส่วนต่างค่าใช้จ่ายปีแรกเป็นบาท", href: "/compare" },
  { title: "ดูทีละกอง", text: "เปิด Fund OneView แล้วไล่แท็บ ค่าธรรมเนียม ความเสี่ยง และที่มา", href: "/explain" },
  { title: "Fee X-Ray", text: "เลื่อนผลตอบแทนและค่าใช้จ่ายที่สมมติ เห็นส่วนต่างจากการทบต้นทันที", href: "/calculator?cat=xray" },
  { title: "ถาม Lensy", text: "ถามต่อจากกองที่เปิดดูอยู่ คำตอบบอกเลขหน้าเอกสาร", href: "/chat" },
];

export const dynamic = "force-dynamic";

/** Live (brief V2 §4): tool demonstrations first, then the lessons and tools they show. */
export default function LivePage() {
  const sessions = upcoming(LIVE_SESSIONS);

  return (
    <AppShell>
      <PageHeader label="Live" title="ดูการใช้เครื่องมือจริง" mark="แบบสด" text="สาธิตเครื่องมือ FinLens แบบสด พร้อมบทเรียนสั้น ๆ เพื่อการเรียนรู้เท่านั้น ไม่ชักชวนซื้อขาย" pose="laptop" />

      <section aria-labelledby="live-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="live-title" className="m-0 text-[22px] font-bold">
          ตาราง Live สาธิตเครื่องมือ
        </h2>
        {sessions.length === 0 ? (
          <>
            <EmptyState title="ยังไม่มีตาราง Live รอบถัดไป" text="เพิ่มเพื่อน LINE ของน้อง Lensy เพื่อรับประกาศเมื่อมีรอบใหม่ ระหว่างนี้ลองตามขั้นตอนด้านล่างได้เลย" pose="laptop" />
            {LINE_ADD_FRIEND_URL !== "#" && <LineAddFriendButton label="เพิ่มเพื่อน LINE รับประกาศ" className="self-start" />}
          </>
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
              <Link href={d.href} className="flex h-full flex-col gap-1.5 rounded-2xl border border-line bg-surface p-4 text-ink no-underline transition hover:border-brand">
                <b className="text-[16.5px]">{d.title}</b>
                <span className="text-[14px] text-ink-muted">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 text-[14px] text-ink-muted">
          อยากอ่านเป็นบทเรียนก่อน ไปที่{" "}
          <Link href="/academy" className="font-semibold text-brand">
            FinLens Academy
          </Link>{" "}
          · คุยกับผู้ใช้คนอื่นที่{" "}
          <Link href="/community" className="font-semibold text-brand">
            Community
          </Link>
        </p>
      </section>

      <p className="m-0 text-[13.5px] text-ink-muted">Live มีไว้เพื่อการศึกษา ไม่ให้คำแนะนำการลงทุนเฉพาะบุคคล ไม่ชักชวนซื้อขาย และไม่รับประกันผลตอบแทน</p>
      <CommunityEntry roomId="market-room" title="พูดคุยก่อนและหลังรายการ" text="ถามต่อจาก Live และแลกเปลี่ยนกับสมาชิกใน Market Room" />
    </AppShell>
  );
}
