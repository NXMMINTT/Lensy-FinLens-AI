"use client";

import { useState } from "react";

import { ACCESS_LABEL, CATEGORY_LABEL, filterRooms, isTrinityRoom, joinHref, ROOM_FILTERS, ROOM_STATUS_LABEL, type PublicRoom, type RoomFilter } from "@/lib/community";

import { CommunityRules } from "./CommunityJoin";

const STATUS_TONE: Record<PublicRoom["status"], string> = {
  open: "bg-brand-soft text-brand",
  pending: "bg-gold-soft text-gold-ink",
  roadmap: "bg-line text-ink-body",
  closed: "bg-line text-ink-muted",
};

/**
 * The rules with their tick, then ค้นหาชุมชนของคุณ: the filter and one card per room (brief V3 §4).
 * A room's button goes to the server, which checks the rights and only then hands out the LINE link;
 * this page never holds a link. Until a room is open and has its link, the button says so.
 */
export function RoomBrowser({ rooms }: { rooms: PublicRoom[] }) {
  const [agreed, setAgreed] = useState(false);
  const [filter, setFilter] = useState<RoomFilter>("all");
  const shown = filterRooms(rooms, filter);

  return (
    <>
      <CommunityRules agreed={agreed} onAgree={setAgreed} />

      <section aria-labelledby="rooms-title" className="flex flex-col gap-4">
        <h2 id="rooms-title" className="m-0 text-[22px] font-bold">
          ค้นหาชุมชนของคุณ
        </h2>
        <div role="group" aria-label="กรองห้อง" className="flex flex-wrap gap-2">
          {ROOM_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              disabled={!f.ready}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] rounded-full border px-4 text-[14.5px] font-semibold ${
                filter === f.id ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink-body"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {f.label}
              {!f.ready && <span className="ml-1 text-[12px] font-normal">(ยังไม่พร้อมใช้งาน)</span>}
            </button>
          ))}
        </div>

        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
          {shown.map((r) => (
            <li key={r.id} id={`room-${r.id}`} className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <Cover room={r} />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-bold">
                  <span className={`rounded-full px-2.5 py-0.5 ${STATUS_TONE[r.status]}`}>{ROOM_STATUS_LABEL[r.status]}</span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-ink-body">{ACCESS_LABEL[r.access]}</span>
                  {r.category && <span className="rounded-full border border-line px-2.5 py-0.5 text-ink-body">{CATEGORY_LABEL[r.category]}</span>}
                </span>
                <h3 className="m-0 text-[18px] font-bold text-ink">{r.name}</h3>
                <p className="m-0 text-[14.5px] text-ink-body">{r.description}</p>
                <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px] text-ink-muted">
                  <dt>ผู้ดูแล</dt>
                  <dd className="m-0">{r.moderator ?? "รอทีมแจ้ง"}</dd>
                  <dt>กติกา</dt>
                  <dd className="m-0">ฉบับ {r.rulesVersion}</dd>
                </dl>
                <span className="mt-auto pt-2">
                  <JoinButton room={r} agreed={agreed} />
                </span>
              </div>
            </li>
          ))}
        </ul>
        {!rooms.some((r) => r.ready) && <p className="m-0 text-[13px] text-ink-muted">ห้องทั้งหมดเป็นชื่อที่เสนอให้ทีมสร้าง ยังไม่มีลิงก์เข้าร่วมจริง</p>}
      </section>
    </>
  );
}

function Cover({ room }: { room: PublicRoom }) {
  if (room.coverImage) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={room.coverImage} alt="" className="h-28 w-full object-cover" />;
  }
  return (
    <span aria-hidden="true" className="flex h-20 items-end bg-gradient-to-br from-brand-soft to-brand-tint px-4 pb-2 text-[12px] font-bold uppercase tracking-wider text-brand">
      {room.category ? CATEGORY_LABEL[room.category] : "FinLens Community"} · รอรูปหน้าปก
    </span>
  );
}

function JoinButton({ room, agreed }: { room: PublicRoom; agreed: boolean }) {
  const off = "inline-flex min-h-[44px] items-center justify-center rounded-full bg-line px-5 text-[14.5px] font-bold text-ink-muted";
  if (!room.ready) {
    const text = isTrinityRoom(room) ? "ปิด · แสดงเป็นแนวคิดเท่านั้น" : room.status === "roadmap" ? "แผนต่อยอด" : room.status === "closed" ? "ปิด" : "รอเปิด";
    return (
      <span aria-disabled="true" className={off}>
        {text}
      </span>
    );
  }
  if (!agreed) {
    return (
      <a href="#join" className={`${off} no-underline`}>
        ติ๊กยอมรับกติกาด้านบนก่อนเข้าร่วม
      </a>
    );
  }
  return (
    // a plain link, not next/link: the server answers with a redirect to LINE, nothing to prefetch
    <a
      href={joinHref(room.id)}
      rel="nofollow"
      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-linegreen px-5 text-[14px] font-bold text-obsidian no-underline hover:bg-linegreen-hover"
    >
      {room.access === "Free" ? "เข้าร่วมผ่าน LINE OpenChat" : "ตรวจสิทธิแล้วเข้าร่วม"}
    </a>
  );
}
