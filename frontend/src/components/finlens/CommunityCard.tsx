import Link from "next/link";

import { ROOM_STATUS_LABEL, roomHref } from "@/lib/community";
import { publicRooms } from "@/lib/communityRooms";

import { Lensy } from "./Lensy";

/** The fund pages lead to Fund Club (brief V3 §3: หน้ากองทุน → เข้าร่วม Fund Club). */
const ROOM_ID = "fund-club";

/**
 * A free LINE community for people interested in the same kind of investment: to learn and swap
 * experience, never buy/sell calls. No referral code, no "special rights", no promised returns
 * (the wording follows the team's legal notes: advice and solicitation need a licence).
 *
 * It leads to the room's card on the Community Hub, where the rules come first and the server hands
 * out the LINE link (brief V3). It used to open NEXT_PUBLIC_LINE_COMMUNITY_URL, which put the link in
 * the browser's code; the room's link now lives in data/community/rooms.csv. Server component.
 */
export function CommunityCard() {
  const room = publicRooms().find((r) => r.id === ROOM_ID);
  if (!room) return null;

  return (
    <section
      aria-labelledby="community-title"
      className="relative overflow-hidden rounded-2xl border border-brand/15 bg-gradient-to-br from-brand-soft via-brand-tint to-surface px-6 py-7 md:px-9 md:py-8"
    >
      <div className="relative flex max-w-[600px] flex-col gap-3">
        <span className="text-[13px] font-bold uppercase tracking-wider text-brand">FinLens Community</span>
        <h2 id="community-title" className="m-0 text-[24px] font-bold leading-snug text-ink md:text-[30px]">
          <span className="whitespace-nowrap">ลงทุนแนวเดียวกัน</span> <span className="whitespace-nowrap">เรียนรู้ไปด้วยกัน</span>
        </h2>
        <p className="m-0 text-[16px] leading-relaxed text-ink-body">
          พบปะและแลกเปลี่ยนประสบการณ์กับผู้ที่สนใจกองทุนหรือแนวทางการลงทุนคล้ายกัน พูดคุยเรื่องความเสี่ยง ค่าธรรมเนียม และข้อมูลที่ตรวจสอบได้ ในชุมชนฟรีของ FinLens AI
        </p>
        <span className="text-[14px] font-semibold text-ink-body">
          {room.name} · {ROOM_STATUS_LABEL[room.status]}
        </span>
        {/* the rules and scope come before the LINE room (brief V2 §5), so the card leads to them first */}
        <Link
          href={roomHref(room.id)}
          className="mt-1 inline-flex min-h-[52px] items-center justify-center gap-2.5 self-stretch rounded-full bg-linegreen px-7 font-bold text-white no-underline shadow-[0_10px_24px_rgba(6,199,85,.3)] hover:bg-[#05B34C] sm:self-start"
        >
          <LineBubble />
          เข้าร่วม {room.name}
        </Link>
        <p className="m-0 text-[13.5px] leading-relaxed text-ink-muted">
          ชุมชนนี้มีไว้เพื่อการศึกษาและแลกเปลี่ยนความคิดเห็น ไม่ให้คำแนะนำการลงทุนเฉพาะบุคคล ไม่รับบริหารเงินลงทุน และไม่รับประกันผลตอบแทน
        </p>
      </div>
      <span aria-hidden="true" className="absolute bottom-0 right-6 hidden md:block">
        <Lensy pose="heart" size={170} />
      </span>
    </section>
  );
}

/** The LINE speech bubble, as on the add-friend button. */
function LineBubble() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8.1-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8z" />
    </svg>
  );
}
