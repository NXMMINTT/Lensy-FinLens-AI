/**
 * The Community rooms from the team's file data/community/rooms.csv (brief V3 §8). Server-side only:
 * it reads the file system and holds the invite links, which must never reach the browser.
 *
 * Where a room's LINE OpenChat link comes from:
 * - a Free room: the invite_url column of rooms.csv;
 * - any other room: the server env COMMUNITY_INVITE_<ROOM_ID> (e.g. COMMUNITY_INVITE_PREMIUM_ROOM),
 *   never the CSV, because the repository can be read by others. Hiding the link is not the only
 *   guard either: the room should also ask the LINE admin to approve each member (brief §7).
 * - Trinity rooms: no link at all until Trinity confirms the service, who is responsible and the licence.
 *
 * TODO: "ห้อง Premium" and "ห้อง Professional" are placeholder names: waiting for the team's room names.
 *
 * join_click_count stays empty: there is no database yet (README: how clicks will be counted).
 */
import fs from "node:fs";
import path from "node:path";

import { parseCsv } from "./csv";
import { entitlementsFor, memberPlansFor } from "./entitlement";
import type { Session } from "./session";
import { ACCESS_LEVELS, CATEGORIES, HIDDEN_ROOMS, isTrinityRoom, ROOM_COLUMNS, ROOM_STATUSES, hasRights, type AccessLevel, type JoinRefusal, type PublicRoom, type RoomCategory, type RoomRights, type RoomStatus } from "./community";

export const ROOMS_FILE = path.join(process.cwd(), "data", "community", "rooms.csv");

export type Room = Omit<PublicRoom, "ready"> & { inviteUrl: string | null };

const oneOf = <T extends string>(list: readonly T[], v: string, what: string, id: string): T => {
  if (!(list as readonly string[]).includes(v)) throw new Error(`rooms.csv ${id}: ${what} "${v}" is not one of ${list.join(", ")}`);
  return v as T;
};

export function rowToRoom(row: Record<string, string>): Room {
  for (const c of ROOM_COLUMNS) if (!(c in row)) throw new Error(`rooms.csv: missing column "${c}"`);
  const id = row.room_id;
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`rooms.csv: room_id "${id}" must be lower-case letters, digits and "-"`);
  const access = oneOf<AccessLevel>(ACCESS_LEVELS, row.access_level, "access_level", id);
  const inviteUrl = row.invite_url || null;
  if (inviteUrl && access !== "Free") throw new Error(`rooms.csv ${id}: a ${access} room's link goes in the server env, not in the file`);
  if (inviteUrl && !/^https:\/\/line\.me\//.test(inviteUrl)) throw new Error(`rooms.csv ${id}: invite_url must be a https://line.me/ link`);
  return {
    id,
    name: row.room_name,
    category: row.category ? oneOf<RoomCategory>(CATEGORIES, row.category, "category", id) : null,
    coverImage: row.cover_image || null,
    description: row.description,
    inviteUrl,
    access,
    status: oneOf<RoomStatus>(ROOM_STATUSES, row.room_status, "room_status", id),
    moderator: row.moderator || null,
    rulesVersion: row.rules_version,
    partnerApproved: row.partner_approved === "true",
  };
}

let cache: Room[] | null = null;

export function getRooms(file = ROOMS_FILE): Room[] {
  if (file === ROOMS_FILE && cache) return cache;
  const rooms = fs.existsSync(file) ? parseCsv(fs.readFileSync(file, "utf8")).map(rowToRoom) : [];
  if (file === ROOMS_FILE) cache = rooms;
  return rooms;
}

/** The room without its link, safe to put in a page: only whether it can be joined at all. */
export function toPublic(r: Room, env: Record<string, string | undefined> = process.env): PublicRoom {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { inviteUrl, ...pub } = r;
  const all = { premium: true, professional: true, partner: true };
  return { ...pub, ready: joinTarget(r, all, true, env).ok };
}

export const publicRooms = (rooms: Room[] = getRooms(), env: Record<string, string | undefined> = process.env): PublicRoom[] =>
  rooms.filter((r) => !HIDDEN_ROOMS.includes(r.id)).map((r) => toPublic(r, env));

export const inviteEnvName = (id: string) => `COMMUNITY_INVITE_${id.toUpperCase().replace(/-/g, "_")}`;

/** The room's real link, or null. Trinity rooms never have one. */
export function inviteUrlFor(r: Room, env: Record<string, string | undefined> = process.env): string | null {
  if (isTrinityRoom(r)) return null;
  if (r.access === "Free") return r.inviteUrl;
  const url = env[inviteEnvName(r.id)]?.trim();
  return url && /^https:\/\/line\.me\//.test(url) ? url : null;
}

export type JoinResult = { ok: true; url: string } | { ok: false; reason: JoinRefusal };

/**
 * Whether to hand out the room's link: the room is open and has a link, a Partner room is approved by
 * the partner, and the person's rights (from the server) reach its level. Anything else: no link.
 */
export function joinTarget(r: Room | undefined, rights: RoomRights, signedIn: boolean, env: Record<string, string | undefined> = process.env): JoinResult {
  if (!r) return { ok: false, reason: "unknown" };
  const url = inviteUrlFor(r, env);
  if (r.status !== "open" || !url || isTrinityRoom(r)) return { ok: false, reason: "not-open" };
  if (r.access === "Partner" && !r.partnerApproved) return { ok: false, reason: "not-open" };
  if (!hasRights(r.access, rights)) return { ok: false, reason: signedIn ? "rights" : "signin" };
  return { ok: true, url };
}

/** The person's room rights, from the verified session and the member lists (lib/entitlement.ts). */
export function roomRightsFor(session: Session | null, env: Record<string, string | undefined> = process.env): RoomRights {
  const e = entitlementsFor(session, env);
  return { premium: memberPlansFor(session, env).premium, professional: e.pro, partner: e.indicators };
}
