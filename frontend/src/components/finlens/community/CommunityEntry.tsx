import Link from "next/link";

import { ROOM_STATUS_LABEL, roomHref } from "@/lib/community";
import { publicRooms } from "@/lib/communityRooms";

/**
 * A way into Community from the page people are on (brief V3 §3). It leads to the room's card on the
 * hub, where the rules come first; never straight to LINE. Server component: it reads the room's
 * status from data/community/rooms.csv, without its link.
 */
export function CommunityEntry({ roomId, title, text }: { roomId?: string; title: string; text: string }) {
  const room = roomId ? publicRooms().find((r) => r.id === roomId) : undefined;
  return (
    <aside aria-label="Community" className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-surface p-4 md:p-5">
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-gold-ink">
          FinLens Community
          {room && <span className="rounded-full bg-surface px-2 py-0.5 normal-case tracking-normal text-ink-body">{room.name} · {ROOM_STATUS_LABEL[room.status]}</span>}
        </span>
        <b className="text-[16.5px] text-ink">{title}</b>
        <span className="text-[14px] text-ink-body">{text}</span>
      </span>
      <Link href={room ? roomHref(room.id) : "/community"} className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line px-5 text-[14px] font-semibold text-ink no-underline transition duration-base hover:border-ink hover:bg-ink hover:text-surface">
        {room ? "ดูห้องและกติกา" : "ไปที่ Community Hub"}
      </Link>
    </aside>
  );
}
