/**
 * GET /api/community/join/[room] -> the room's LINE OpenChat, or back to the hub with the reason.
 * The only place a room's link leaves the server: the room is read from data/community/rooms.csv,
 * the session cookie verified and the rights checked here, on every click (lib/communityRooms.ts).
 * A refusal never carries the link. Every click writes one log line (join_click_count, README): the
 * room, the outcome and the date only, never who clicked. Count them from the Vercel logs.
 */
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { roomHref } from "@/lib/community";
import { getRooms, joinTarget, roomRightsFor } from "@/lib/communityRooms";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HEADERS = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

export async function GET(req: Request, { params }: { params: Promise<{ room: string }> }) {
  const { room: id } = await params;
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  const room = getRooms().find((r) => r.id === id);
  const target = joinTarget(room, roomRightsFor(session), !!session);
  console.info(JSON.stringify({ event: "community_join_click", room: room?.id ?? "unknown", result: target.ok ? "joined" : target.reason, date: new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" }) }));
  if (target.ok) return NextResponse.redirect(target.url, { status: 302, headers: HEADERS });

  const back = new URL(room ? roomHref(room.id) : "/community", req.url);
  back.searchParams.set("join", target.reason);
  if (room) back.searchParams.set("room", room.id);
  return NextResponse.redirect(back, { status: 303, headers: HEADERS });
}
