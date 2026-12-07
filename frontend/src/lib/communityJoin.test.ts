/**
 * The room link is handed out only by the server, after it checks the room and the person's rights:
 * someone without the rights never receives it, in the redirect, the body or a page.
 */
import fs from "node:fs";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { NO_RIGHTS } from "./community";
import { getRooms as realRooms, joinTarget, rowToRoom, type Room } from "./communityRooms";
import { signSession } from "./session";

const jar = vi.hoisted(() => ({ cookie: undefined as string | undefined, rooms: null as Room[] | null }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: (n: string) => (n === "fl_session" && jar.cookie ? { value: jar.cookie } : undefined) }) }));
vi.mock("./communityRooms", async (orig) => {
  const mod = await orig<typeof import("./communityRooms")>();
  return { ...mod, getRooms: () => jar.rooms ?? mod.getRooms() };
});

const FREE_URL = "https://line.me/ti/g2/free-room-link";
const PREMIUM_URL = "https://line.me/ti/g2/premium-room-link";
const PRO_URL = "https://line.me/ti/g2/pro-room-link";
const PARTNER_URL = "https://line.me/ti/g2/partner-room-link";
const TRINITY_URL = "https://line.me/ti/g2/trinity-link";
const ALL_URLS = [FREE_URL, PREMIUM_URL, PRO_URL, PARTNER_URL, TRINITY_URL];

const room = (id: string, access: string, status = "open", over: Record<string, string> = {}) =>
  rowToRoom({
    room_id: id,
    room_name: id,
    category: "",
    cover_image: "",
    description: "",
    invite_url: "",
    access_level: access,
    room_status: status,
    moderator: "",
    rules_version: "draft-1",
    partner_approved: "false",
    join_click_count: "",
    ...over,
  });

const TEST_ROOMS = [
  room("free-open", "Free", "open", { invite_url: FREE_URL }),
  room("free-pending", "Free", "pending", { invite_url: FREE_URL }),
  room("premium-open", "Premium"),
  room("pro-open", "Professional"),
  room("partner-open", "Partner", "open", { partner_approved: "true" }),
  room("partner-unapproved", "Partner"),
  room("trinity-signal-room", "Partner", "open", { partner_approved: "true" }),
];

async function hit(id: string) {
  const { GET } = await import("../app/api/community/join/[room]/route");
  const res = await GET(new Request(`http://localhost/api/community/join/${id}`), { params: Promise.resolve({ room: id }) });
  return { status: res.status, location: res.headers.get("location") ?? "", body: await res.text(), cache: res.headers.get("cache-control") };
}

const leaks = (r: { location: string; body: string }) => ALL_URLS.some((u) => r.location.includes(u) || r.body.includes(u));

describe("GET /api/community/join/[room]", () => {
  afterEach(() => {
    jar.cookie = undefined;
    jar.rooms = null;
    vi.unstubAllEnvs();
  });

  function setUp() {
    jar.rooms = TEST_ROOMS;
    vi.stubEnv("COMMUNITY_INVITE_PREMIUM_OPEN", PREMIUM_URL);
    vi.stubEnv("COMMUNITY_INVITE_PRO_OPEN", PRO_URL);
    vi.stubEnv("COMMUNITY_INVITE_PARTNER_OPEN", PARTNER_URL);
    vi.stubEnv("COMMUNITY_INVITE_PARTNER_UNAPPROVED", PARTNER_URL);
    vi.stubEnv("COMMUNITY_INVITE_TRINITY_SIGNAL_ROOM", TRINITY_URL);
  }

  it("an open free room sends anyone to LINE, without a login", async () => {
    setUp();
    const r = await hit("free-open");
    expect(r.status).toBe(302);
    expect(r.location).toBe(FREE_URL);
    expect(r.cache).toBe("no-store");
  });

  it("signed out: a members' room sends back to the hub asking to sign in, with no link", async () => {
    setUp();
    for (const id of ["premium-open", "pro-open", "partner-open"]) {
      const r = await hit(id);
      expect(r.status, id).toBe(303);
      expect(new URL(r.location).pathname, id).toBe("/community");
      expect(new URL(r.location).searchParams.get("join"), id).toBe("signin");
      expect(leaks(r), id).toBe(false);
    }
  });

  it("signed in without the plan, or with a demo login: no link", async () => {
    setUp();
    for (const demo of [false, true]) {
      jar.cookie = await signSession({ sub: "someone", demo });
      for (const id of ["premium-open", "pro-open", "partner-open"]) {
        const r = await hit(id);
        expect(new URL(r.location).searchParams.get("join"), id).toBe("rights");
        expect(leaks(r), id).toBe(false);
      }
    }
  });

  it("each plan opens its own room only", async () => {
    setUp();
    jar.cookie = await signSession({ sub: "member", demo: false });
    vi.stubEnv("FINLENS_PREMIUM_MEMBERS", "member");
    expect((await hit("premium-open")).location).toBe(PREMIUM_URL);
    expect(leaks(await hit("pro-open"))).toBe(false);
    expect(leaks(await hit("partner-open"))).toBe(false);
    vi.stubEnv("FINLENS_PRO_MEMBERS", "member");
    expect((await hit("pro-open")).location).toBe(PRO_URL);
    vi.stubEnv("FINLENS_INDICATOR_MEMBERS", "member");
    expect((await hit("partner-open")).location).toBe(PARTNER_URL);
  });

  it("with every right: a room not open, a partner room not approved, a Trinity room or an unknown room give no link", async () => {
    setUp();
    jar.cookie = await signSession({ sub: "all", demo: false });
    vi.stubEnv("FINLENS_PREMIUM_MEMBERS", "all");
    vi.stubEnv("FINLENS_PRO_MEMBERS", "all");
    vi.stubEnv("FINLENS_INDICATOR_MEMBERS", "all");
    for (const id of ["free-pending", "partner-unapproved", "trinity-signal-room"]) {
      const r = await hit(id);
      expect(new URL(r.location).searchParams.get("join"), id).toBe("not-open");
      expect(leaks(r), id).toBe(false);
    }
    const u = await hit("no-such-room");
    expect(new URL(u.location).searchParams.get("join")).toBe("unknown");
  });

  it("today's rooms.csv hands out no link to anyone, even with every right", () => {
    const all = { premium: true, professional: true, partner: true };
    for (const r of realRooms()) {
      expect(joinTarget(r, all, true, {}).ok, r.id).toBe(false);
      expect(joinTarget(r, NO_RIGHTS, false, {}).ok, r.id).toBe(false);
    }
  });
});

describe("the link never reaches the browser's code", () => {
  const SRC = path.join(process.cwd(), "src");
  const files = (fs.readdirSync(SRC, { recursive: true }) as string[]).map(String).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f));
  const read = (f: string) => fs.readFileSync(path.join(SRC, f), "utf8");

  it("no client component reads the rooms file or the invite env", () => {
    const client = files.filter((f) => /^\s*["']use client["']/.test(read(f)));
    expect(client.length).toBeGreaterThan(5);
    for (const f of client) {
      expect(read(f), f).not.toMatch(/communityRooms|inviteUrl|invite_url|COMMUNITY_INVITE/);
    }
  });

  it("no invite link is written in the code, and no NEXT_PUBLIC_ variable carries one", () => {
    for (const f of files) {
      if (f.endsWith(".test.ts")) continue;
      expect(read(f), f).not.toMatch(/line\.me\/ti\/g2\//);
      expect(read(f), f).not.toMatch(/NEXT_PUBLIC_COMMUNITY_INVITE/);
    }
  });
});
