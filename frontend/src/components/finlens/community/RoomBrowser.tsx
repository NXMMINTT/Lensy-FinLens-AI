"use client";

import { Activity, Briefcase, ChartColumn, ChevronDown, Crown, Handshake, Sprout, Users, Wallet, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { ACCESS_LABEL, CATEGORY_LABEL, filterRooms, isTrinityRoom, joinHref, ROOM_FILTERS, ROOM_STATUS_LABEL, type PublicRoom, type RoomFilter } from "@/lib/community";

import { CommunityRules } from "./CommunityJoin";

/** One icon per room, as in the brief's hub mock-up; a room added later gets the people icon. */
const ROOM_ICON: Record<string, LucideIcon> = {
  "starter-club": Sprout,
  "market-room": ChartColumn,
  "fund-club": Wallet,
  "indicator-lab": Activity,
  "premium-room": Crown,
  "professional-room": Briefcase,
  "trinity-indicator-club": Handshake,
};

const ACCESS_TONE: Record<PublicRoom["access"], string> = {
  Free: "text-linegreen",
  Premium: "text-gold",
  Professional: "text-gold",
  Partner: "text-ink-muted",
};

const STATUS_TONE: Record<PublicRoom["status"], string> = {
  open: "border border-line text-ink",
  pending: "bg-gold-soft text-gold-ink",
  roadmap: "bg-line text-ink-body",
  closed: "bg-line text-ink-muted",
};

/**
 * ค้นหาชุมชนของคุณ (brief V3 §4): the filter and one compact row per room; a row opens to its details
 * and join button. The rules and their tick come after the list, before any join can happen. A room's
 * button goes to the server, which checks the rights and only then hands out the LINE link; this page
 * never holds a link. Until a room is open and has its link, the button says so.
 */
export function RoomBrowser({ rooms }: { rooms: PublicRoom[] }) {
  const [agreed, setAgreed] = useState(false);
  const [filter, setFilter] = useState<RoomFilter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = filterRooms(rooms, filter);

  // the other pages link to /community#room-<id>: open that room
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash).replace(/^#room-/, "");
    if (rooms.some((r) => r.id === id)) setOpenId(id);
  }, [rooms]);

  return (
    <>
      <section aria-labelledby="rooms-title" className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                className={`min-h-[40px] rounded-full border px-4 text-[14.5px] font-semibold transition ${
                  filter === f.id ? "border-ink bg-ink text-surface" : "border-line bg-surface text-ink-body hover:border-ink/40"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {f.label}
                {!f.ready && <span className="ml-1 text-[12px] font-normal">(เร็วๆ นี้)</span>}
              </button>
            ))}
          </div>
        </div>

        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {shown.map((r) => {
            const Icon = ROOM_ICON[r.id] ?? Users;
            const open = openId === r.id;
            return (
              <li
                key={r.id}
                id={`room-${r.id}`}
                className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-surface transition-colors ${open ? "border-gold/50" : "border-line hover:border-ink/25"}`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`room-${r.id}-details`}
                  onClick={() => setOpenId(open ? null : r.id)}
                  className="flex w-full items-center gap-4 p-4 text-left md:px-5"
                >
                  {r.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.coverImage} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-line-subtle text-gold">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[16.5px] font-bold leading-snug text-ink">{r.name}</span>
                    <span className="line-clamp-1 text-[14px] text-ink-muted">{r.description}</span>
                    <span className={`text-[13px] font-semibold ${ACCESS_TONE[r.access]}`}>
                      {r.access === "Free" ? "เข้าร่วมฟรี" : `สำหรับ${ACCESS_LABEL[r.access]}`}
                      <span className="font-normal text-ink-muted"> · {ROOM_STATUS_LABEL[r.status]}</span>
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[13.5px] font-semibold text-ink-body sm:inline-flex">
                    {open ? "ซ่อนรายละเอียด" : "ดูรายละเอียดห้อง"}
                    <ChevronDown aria-hidden="true" size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
                  </span>
                  <ChevronDown aria-hidden="true" size={20} className={`shrink-0 text-ink-muted transition-transform sm:hidden ${open ? "rotate-180" : ""}`} />
                </button>

                {open && (
                  <div id={`room-${r.id}-details`} className="flex flex-col gap-3 border-t border-line px-4 pb-5 pt-4 md:pl-[84px] md:pr-5">
                    <p className="m-0 text-[15px] text-ink-body">{r.description}</p>
                    <span className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-bold">
                      <span className={`rounded-full px-2.5 py-0.5 ${STATUS_TONE[r.status]}`}>{ROOM_STATUS_LABEL[r.status]}</span>
                      <span className="rounded-full border border-line px-2.5 py-0.5 text-ink-body">{ACCESS_LABEL[r.access]}</span>
                      {r.category && <span className="rounded-full border border-line px-2.5 py-0.5 text-ink-body">{CATEGORY_LABEL[r.category]}</span>}
                    </span>
                    <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px] text-ink-muted">
                      <dt>ผู้ดูแล</dt>
                      <dd className="m-0">{r.moderator ?? "รอทีมแจ้ง"}</dd>
                      <dt>กติกา</dt>
                      <dd className="m-0">ฉบับ {r.rulesVersion}</dd>
                    </dl>
                    <span className="pt-1">
                      <JoinButton room={r} agreed={agreed} />
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {!rooms.some((r) => r.ready) && <p className="m-0 text-[13px] text-ink-muted">ห้องทั้งหมดเป็นชื่อที่เสนอให้ทีมสร้าง ยังไม่มีลิงก์เข้าร่วมจริง</p>}
      </section>

      <CommunityRules agreed={agreed} onAgree={setAgreed} />
    </>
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
        ติ๊กยอมรับกติกาด้านล่างก่อนเข้าร่วม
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
