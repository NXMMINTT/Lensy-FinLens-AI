import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { CommunityPeople } from "@/components/finlens/community/CommunityPeople";
import { RoomBrowser } from "@/components/finlens/community/RoomBrowser";
import { JOIN_REFUSAL, type JoinRefusal } from "@/lib/community";
import { publicRooms } from "@/lib/communityRooms";
import { LIVE_SESSIONS, upcoming } from "@/lib/live";

export const metadata: Metadata = {
  title: "Community Hub | FinLens AI",
  description: "รวมห้องชุมชน FinLens บน LINE OpenChat แยกตามความสนใจ หุ้น กองทุน และ Indicator อ่านกติกาก่อนเข้าร่วม ไม่ใช่คำแนะนำการลงทุน",
};

export const dynamic = "force-dynamic";

/**
 * Community Hub (brief V3 from Prew): the site lists the rooms and takes people to LINE OpenChat;
 * there is no chat on the site. The rooms come from data/community/rooms.csv without their links
 * (lib/communityRooms.ts); a link is handed out only by /api/community/join/[room], which checks the
 * rights first and sends people back here with ?join=<reason> when it does not. The rules and scope
 * come before any join button (brief V2 §5). Live demos are on /live; the next one is linked here.
 */
export default async function CommunityPage({ searchParams }: { searchParams: Promise<{ join?: string; room?: string }> }) {
  const { join, room } = await searchParams;
  const rooms = publicRooms();
  const refused = join && join in JOIN_REFUSAL ? JOIN_REFUSAL[join as JoinRefusal] : null;
  const refusedRoom = rooms.find((r) => r.id === room);
  const next = upcoming(LIVE_SESSIONS)[0];

  return (
    <AppShell>
      <PageHeader
        label="FINLENS COMMUNITY"
        title="ลงทุนไม่จำเป็นต้อง"
        mark="เรียนรู้คนเดียว"
        text="พบเพื่อนที่สนใจเรื่องเดียวกัน แชร์ประสบการณ์ และเรียนรู้การใช้เครื่องมือไปด้วยกัน"
        pose="heart"
        art={<CommunityPeople size={140} />}
      />

      {refused && (
        <p role="status" className="m-0 rounded-2xl border border-gold/40 bg-gold-soft p-4 text-[15px] font-semibold text-gold-ink">
          {refusedRoom ? `${refusedRoom.name}: ` : ""}
          {refused}
          {join === "signin" && (
            <>
              {" "}
              <Link href="/login?next=/community" className="text-brand">
                เข้าสู่ระบบ
              </Link>
            </>
          )}
        </p>
      )}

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

      <RoomBrowser rooms={rooms} />

      <section aria-labelledby="ask-ai-title" className="flex flex-col gap-2 rounded-2xl border border-brand/20 bg-brand-tint p-5 md:p-6">
        <h2 id="ask-ai-title" className="m-0 text-[20px] font-bold">
          ต้องการถาม AI แบบส่วนตัว?
        </h2>
        <p className="m-0 text-[15px] text-ink-body">
          ใช้ LINE Lensy AI ซึ่งแยกจากห้องชุมชน ถามเรื่องกองทุน ข่าว และ Indicator ได้แบบส่วนตัว ห้องชุมชนเป็นที่คุยระหว่างสมาชิก ส่วนน้อง Lensy ตอบคุณคนเดียว
        </p>
        <Link href="/chat" className="inline-flex min-h-[44px] items-center justify-center self-start rounded-full bg-brand px-5 font-bold text-white no-underline hover:bg-brand-dark">
          ถาม Lensy
        </Link>
      </section>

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
