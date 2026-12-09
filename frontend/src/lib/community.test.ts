import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { ACCESS_LEVELS, filterRooms, FIRST_ROOMS, hasRights, isTrinityRoom, NO_RIGHTS, ROOM_COLUMNS, ROOM_FILTERS } from "./community";
import { getRooms, inviteUrlFor, publicRooms, ROOMS_FILE, rowToRoom } from "./communityRooms";
import { COMMUNITY_RULES_VERSION } from "./legal";

const header = () => fs.readFileSync(ROOMS_FILE, "utf8").replace(/^﻿/, "").split(/\r?\n/)[0].split(",");
const row = (over: Record<string, string> = {}) => ({
  ...Object.fromEntries(ROOM_COLUMNS.map((c) => [c, ""])),
  room_id: "test-room",
  room_name: "Test",
  description: "d",
  access_level: "Free",
  room_status: "open",
  rules_version: COMMUNITY_RULES_VERSION,
  partner_approved: "false",
  ...over,
});

describe("rooms.csv (brief V3 §8)", () => {
  const rooms = getRooms();

  it("has exactly the brief's fields, as columns", () => {
    expect(header()).toEqual([...ROOM_COLUMNS]);
  });

  it("lists the brief's rooms by their names in the brief", () => {
    expect(rooms.map((r) => r.name)).toEqual([
      "FinLens Starter Club",
      "FinLens Market Room",
      "FinLens Indicator Lab",
      "FinLens Fund Club",
      "FinLens Premium Club",
      "FinLens Professional Network",
      "Trinity Signal Room",
      "Trinity Indicator Club",
    ]);
    expect(new Set(rooms.map((r) => r.access))).toEqual(new Set(ACCESS_LEVELS));
  });

  it("has no real link yet, so no room is open: Market Room and Indicator Lab wait, the rest are later plans", () => {
    for (const r of rooms) {
      expect(r.inviteUrl, r.id).toBeNull();
      expect(r.status, r.id).not.toBe("open");
      expect(inviteUrlFor(r, {}), r.id).toBeNull();
    }
    const waiting = rooms.filter((r) => r.status === "pending").map((r) => r.id);
    expect(waiting).toEqual([...FIRST_ROOMS]);
  });

  it("Trinity rooms are an idea only: closed, not approved, no link, nothing about signals for sale", () => {
    const trinity = rooms.filter(isTrinityRoom);
    expect(trinity.map((r) => r.id)).toEqual(["trinity-signal-room", "trinity-indicator-club"]);
    for (const r of trinity) {
      expect(r.status).toBe("closed");
      expect(r.access).toBe("Partner");
      expect(r.partnerApproved).toBe(false);
      // even a link set by mistake in the env is not used
      expect(inviteUrlFor(r, { [`COMMUNITY_INVITE_${r.id.toUpperCase().replace(/-/g, "_")}`]: "https://line.me/ti/g2/x" })).toBeNull();
    }
    expect(trinity[0].description).toContain("ยังไม่เปิดให้บริการสัญญาณซื้อขาย");
  });

  it("shows no member counts and no made-up figures; every room names the current rules", () => {
    const raw = fs.readFileSync(ROOMS_FILE, "utf8");
    expect(raw).not.toMatch(/สมาชิก\s*[\d,]+|[\d,]+\s*(คน|members)/);
    for (const r of rooms) {
      expect(r.rulesVersion, r.id).toBe(COMMUNITY_RULES_VERSION);
      expect(r.moderator, r.id).toBeNull();
    }
    // clicks are not counted yet (no database)
    for (const line of raw.trim().split(/\r?\n/).slice(1)) expect(line.endsWith(","), line).toBe(true);
  });

  it("Trinity Signal Room stays in the file but is shown on no page", () => {
    expect(rooms.some((r) => r.id === "trinity-signal-room")).toBe(true);
    expect(publicRooms().map((r) => r.id)).not.toContain("trinity-signal-room");
    expect(publicRooms().map((r) => r.id)).toContain("trinity-indicator-club");
  });

  it("the rooms sent to a page carry no link", () => {
    for (const r of publicRooms()) {
      expect(Object.keys(r)).not.toContain("inviteUrl");
      expect(JSON.stringify(r)).not.toMatch(/line\.me/);
      expect(r.ready, r.id).toBe(false);
    }
    // a free room with a link and open status is ready; the page still gets no link
    const open = rowToRoom(row({ invite_url: "https://line.me/ti/g2/x" }));
    const [pub] = publicRooms([open], {});
    expect(pub.ready).toBe(true);
    expect(JSON.stringify(pub)).not.toContain("line.me");
  });
});

describe("reading a room", () => {
  it("refuses a members' link written in the file, and anything but a LINE link", () => {
    expect(() => rowToRoom(row({ access_level: "Premium", invite_url: "https://line.me/ti/g2/x" }))).toThrow(/server env/);
    expect(() => rowToRoom(row({ invite_url: "https://example.com/x" }))).toThrow(/line\.me/);
    expect(rowToRoom(row({ invite_url: "https://line.me/ti/g2/x" })).inviteUrl).toBe("https://line.me/ti/g2/x");
  });

  it("refuses unknown levels, statuses and categories", () => {
    expect(() => rowToRoom(row({ access_level: "VIP" }))).toThrow(/access_level/);
    expect(() => rowToRoom(row({ room_status: "busy" }))).toThrow(/room_status/);
    expect(() => rowToRoom(row({ category: "crypto" }))).toThrow(/category/);
    const { room_id: _, ...noId } = row();
    void _;
    expect(() => rowToRoom(noId as Record<string, string>)).toThrow(/room_id/);
  });

  it("a file that is missing gives no rooms", () => {
    expect(getRooms(path.join(os.tmpdir(), "no-such-rooms.csv"))).toEqual([]);
  });
});

describe("rights and filters", () => {
  it("Free needs nothing; each paid level needs its own right", () => {
    expect(hasRights("Free", NO_RIGHTS)).toBe(true);
    expect(hasRights("Premium", NO_RIGHTS)).toBe(false);
    expect(hasRights("Premium", { ...NO_RIGHTS, premium: true })).toBe(true);
    expect(hasRights("Professional", { ...NO_RIGHTS, premium: true })).toBe(false);
    expect(hasRights("Professional", { ...NO_RIGHTS, professional: true })).toBe(true);
    expect(hasRights("Partner", { premium: true, professional: true, partner: false })).toBe(false);
  });

  it("ทั้งหมด / ฟรี / สมาชิก / พาร์ตเนอร์, with partner not ready yet and members showing cards", () => {
    const rooms = publicRooms();
    expect(ROOM_FILTERS.map((f) => f.label)).toEqual(["ทั้งหมด", "ฟรี", "สมาชิก", "พาร์ตเนอร์"]);
    expect(ROOM_FILTERS.find((f) => f.id === "partner")?.ready).toBe(false);
    expect(filterRooms(rooms, "all")).toHaveLength(rooms.length);
    expect(filterRooms(rooms, "free").map((r) => r.id)).toEqual(["starter-club", "market-room", "indicator-lab", "fund-club"]);
    expect(filterRooms(rooms, "member").map((r) => r.id)).toEqual(["premium-room", "professional-room"]);
    expect(filterRooms(rooms, "partner").every(isTrinityRoom)).toBe(true);
  });
});

describe("the Community Hub page (brief V3 §4)", () => {
  const src = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "src", ...p), "utf8");
  const page = src("app", "(site)", "community", "page.tsx");
  const browser = src("components", "finlens", "community", "RoomBrowser.tsx");

  it("has the brief's wording, the room list, and the private-AI box", () => {
    for (const t of ["FINLENS COMMUNITY", "ลงทุนไม่จำเป็นต้อง", "เรียนรู้คนเดียว", "พบเพื่อนที่สนใจเรื่องเดียวกัน แชร์ประสบการณ์ และเรียนรู้การใช้เครื่องมือไปด้วยกัน", "ต้องการถาม AI แบบส่วนตัว?", "CommunityPeople"]) expect(page, t).toContain(t);
    for (const t of ["ค้นหาชุมชนของคุณ", "ห้องทั้งหมดเป็นชื่อที่เสนอให้ทีมสร้าง ยังไม่มีลิงก์เข้าร่วมจริง", "รอเปิด", "แผนต่อยอด"]) expect(browser, t).toContain(t);
  });

  it("counts each join click in one log line: room, outcome and Thai date, never who clicked", () => {
    const route = src("app", "api", "community", "join", "[room]", "route.ts");
    expect(route).toContain('event: "community_join_click"');
    expect(route).toContain('timeZone: "Asia/Bangkok"');
    const line = route.slice(route.indexOf("console.info"), route.indexOf("\n", route.indexOf("console.info")));
    expect(line).not.toMatch(/session|sub|req\.|ip/i);
  });

  it("gets the rooms without links, and joins only through the server after the rules are ticked", () => {
    expect(page).toContain("publicRooms()");
    expect(page).not.toMatch(/NEXT_PUBLIC_LINE_COMMUNITY_URL|getRooms/);
    expect(browser).toContain("joinHref(room.id)");
    expect(browser).toMatch(/if \(!agreed\)/);
  });
});

describe("before joining: the rules, the scam warnings and 'not advice' (brief V3 §10)", () => {
  it("warn about scams: no admin asks for money, no VIP signal room, fake accounts, guaranteed returns", async () => {
    const { COMMUNITY_SCAM_WARNINGS, COMMUNITY_NOT_ADVICE } = await import("./legal");
    const all = COMMUNITY_SCAM_WARNINGS.join(" ");
    for (const t of ["ขอเงิน", "ห้อง VIP ส่งสัญญาณ", "หลอกลวง", "รับประกันผลตอบแทน", "ก.ล.ต."]) expect(all, t).toContain(t);
    expect(COMMUNITY_NOT_ADVICE).toContain("ไม่ใช่คำแนะนำการลงทุน");
  });

  it("the rules box shows them, with the draft label, above the tick that every join button waits for", () => {
    const rules = fs.readFileSync(path.join(process.cwd(), "src", "components", "finlens", "community", "CommunityJoin.tsx"), "utf8");
    const at = (s: string) => rules.indexOf(s);
    for (const s of ["{COMPLIANCE_DRAFT}", "COMMUNITY_RULES.map", "COMMUNITY_SCAM_WARNINGS.map", "{COMMUNITY_NOT_ADVICE}"]) {
      expect(at(s), s).toBeGreaterThan(0);
      expect(at(s), s).toBeLessThan(at('type="checkbox"'));
    }
  });
});

describe("ways into Community from the other pages (brief V3 §3)", () => {
  const src = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "src", ...p), "utf8");
  const site = (...p: string[]) => src("app", "(site)", ...p, "page.tsx");

  it("each page leads to its room's card on the hub, never straight to LINE", () => {
    const entries: [string, string][] = [
      [site("stocks", "[symbol]"), 'roomId="market-room"'],
      [site("indicators", "[id]"), 'roomId="indicator-lab"'],
      [site("news", "[id]"), 'roomId="market-room"'],
      [site("live"), 'roomId="market-room"'],
      [site("partners"), 'roomId="trinity-indicator-club"'],
    ];
    for (const [text, room] of entries) expect(text, room).toContain(`<CommunityEntry ${room}`);
    expect(site()).toContain("<CommunityEntry ");
    const entry = src("components", "finlens", "community", "CommunityEntry.tsx");
    expect(entry).toContain("roomHref(room.id)");
    expect(entry).not.toMatch(/joinHref|line\.me/);
    for (const id of ["market-room", "indicator-lab", "trinity-indicator-club", "fund-club"]) expect(publicRooms().some((r) => r.id === id), id).toBe(true);
  });

  it("the fund page card leads to Fund Club, no longer through a link in the browser's code", () => {
    const card = src("components", "finlens", "CommunityCard.tsx");
    expect(card).toContain('ROOM_ID = "fund-club"');
    expect(card).toContain("roomHref(room.id)");
    expect(card).not.toMatch(/process\.env\.NEXT_PUBLIC_LINE_COMMUNITY_URL/);
    expect(site("funds", "[code]")).toContain("<CommunityCard />");
  });

  it("the menu lists Community under learning", () => {
    const menu = src("components", "finlens", "app", "FeatureMenu.tsx");
    const learn = menu.slice(menu.indexOf("const LEARN_LINKS"), menu.indexOf("const MORE"));
    expect(learn).toContain('href: "/community"');
  });

  it("the account page lists the rooms the person's rights reach, worked out on the server", async () => {
    const account = site("account");
    expect(account).toContain("roomRightsFor(session)");
    expect(account).toMatch(/!isTrinityRoom\(r\) && hasRights\(r\.access, rights\)/);
    const { roomRightsFor } = await import("./communityRooms");
    const env = { FINLENS_PREMIUM_MEMBERS: "p", FINLENS_PRO_MEMBERS: "x", FINLENS_INDICATOR_MEMBERS: "i" };
    expect(roomRightsFor(null, env)).toEqual(NO_RIGHTS);
    expect(roomRightsFor({ sub: "p", demo: false, exp: 0 }, env)).toEqual({ premium: true, professional: false, partner: false });
    expect(roomRightsFor({ sub: "x", demo: false, exp: 0 }, env)).toEqual({ premium: false, professional: true, partner: false });
    expect(roomRightsFor({ sub: "i", demo: false, exp: 0 }, env)).toEqual({ premium: false, professional: false, partner: true });
    expect(roomRightsFor({ sub: "p", demo: true, exp: 0 }, env)).toEqual(NO_RIGHTS);
  });
});
