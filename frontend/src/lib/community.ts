/**
 * Community Hub (brief V3 from Prew): the site lists the rooms and takes people to LINE OpenChat; it
 * has no chat of its own. This file is browser-safe: it never holds an invite link. The rooms come
 * from data/community/rooms.csv through lib/communityRooms.ts (server only), and the link of a room
 * is handed out only by /api/community/join/[room] after the server has checked the person's rights.
 */

/** The fields of brief §8, as columns of rooms.csv. */
export const ROOM_COLUMNS = [
  "room_id",
  "room_name",
  "category",
  "cover_image",
  "description",
  "invite_url",
  "access_level",
  "room_status",
  "moderator",
  "rules_version",
  "partner_approved",
  "join_click_count",
] as const;

export const CATEGORIES = ["stock", "fund", "indicator"] as const;
export type RoomCategory = (typeof CATEGORIES)[number];
export const CATEGORY_LABEL: Record<RoomCategory, string> = { stock: "หุ้น", fund: "กองทุน", indicator: "Indicator" };

export const ACCESS_LEVELS = ["Free", "Premium", "Professional", "Partner"] as const;
export type AccessLevel = (typeof ACCESS_LEVELS)[number];
export const ACCESS_LABEL: Record<AccessLevel, string> = { Free: "ฟรี", Premium: "สมาชิก Premium", Professional: "สมาชิก Professional", Partner: "พาร์ตเนอร์" };

/** open = เปิด, closed = ปิด, pending = รอเปิด (waiting for its real link), roadmap = แผนต่อยอด. */
export const ROOM_STATUSES = ["open", "closed", "pending", "roadmap"] as const;
export type RoomStatus = (typeof ROOM_STATUSES)[number];
export const ROOM_STATUS_LABEL: Record<RoomStatus, string> = { open: "เปิด", closed: "ปิด", pending: "รอเปิด", roadmap: "แผนต่อยอด" };

/** The rooms that may open first (brief §2: Market Room and Indicator Lab, once they have a real link). */
export const FIRST_ROOMS = ["market-room", "indicator-lab"] as const;

/** A room as the browser sees it: no invite link, no click count. */
export type PublicRoom = {
  id: string;
  name: string;
  category: RoomCategory | null;
  coverImage: string | null;
  description: string;
  access: AccessLevel;
  status: RoomStatus;
  moderator: string | null;
  rulesVersion: string;
  partnerApproved: boolean;
  /** the room is open and the server holds its link; the link itself stays on the server */
  ready: boolean;
};

/** What the person holds, decided on the server from the session (lib/entitlement.ts). */
export type RoomRights = { premium: boolean; professional: boolean; partner: boolean };
export const NO_RIGHTS: RoomRights = { premium: false, professional: false, partner: false };

/** Whether these rights reach the room's access level (Free needs nothing, not even a login). */
export function hasRights(access: AccessLevel, rights: RoomRights): boolean {
  if (access === "Free") return true;
  if (access === "Premium") return rights.premium;
  if (access === "Professional") return rights.professional;
  return rights.partner;
}

/** Trinity rooms are shown as an idea only, closed, with no link (brief §2). */
export const isTrinityRoom = (r: { id: string }) => r.id.startsWith("trinity-");

/**
 * Rooms kept in rooms.csv but not shown on any page. Trinity Signal Room stays off the site until
 * Trinity confirms the service, who is responsible and the licence: a "signal" room on show would
 * contradict the hub's own rule that FinLens runs no signal room.
 */
export const HIDDEN_ROOMS: readonly string[] = ["trinity-signal-room"];

/** The filter on the hub (brief §4): ทั้งหมด / ฟรี / สมาชิก / พาร์ตเนอร์. Partner is not ready yet. */
export const ROOM_FILTERS = [
  { id: "all", label: "ทั้งหมด", ready: true },
  { id: "free", label: "ฟรี", ready: true },
  { id: "member", label: "สมาชิก", ready: true },
  { id: "partner", label: "พาร์ตเนอร์", ready: false },
] as const;
export type RoomFilter = (typeof ROOM_FILTERS)[number]["id"];

export function filterRooms<T extends { access: AccessLevel }>(rooms: T[], f: RoomFilter): T[] {
  if (f === "free") return rooms.filter((r) => r.access === "Free");
  if (f === "member") return rooms.filter((r) => r.access === "Premium" || r.access === "Professional");
  if (f === "partner") return rooms.filter((r) => r.access === "Partner");
  return rooms;
}

/** The link to a room's card on the hub, for the entry points on other pages. */
export const roomHref = (id: string) => `/community#room-${id}`;
/** The server route that checks rights, then sends the person to LINE. */
export const joinHref = (id: string) => `/api/community/join/${encodeURIComponent(id)}`;

/** Why the server did not hand out a link; shown on the hub after the redirect back. */
export const JOIN_REFUSAL = {
  "not-open": "ห้องนี้ยังไม่เปิดให้เข้าร่วม",
  signin: "ห้องนี้สำหรับสมาชิก กรุณาเข้าสู่ระบบด้วย LINE ก่อนค่ะ",
  rights: "บัญชีนี้ยังไม่มีสิทธิเข้าห้องนี้",
  unknown: "ไม่พบห้องนี้",
} as const;
export type JoinRefusal = keyof typeof JOIN_REFUSAL;
