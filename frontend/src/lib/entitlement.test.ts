import { afterEach, describe, expect, it, vi } from "vitest";

import { csvField, entitlementsFor, memberPlansFor, NO_ACCESS, toCsv } from "./entitlement";
import { SESSION_COOKIE, signSession } from "./session";

const jar = vi.hoisted(() => ({ cookie: undefined as string | undefined }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: (n: string) => (n === "fl_session" && jar.cookie ? { value: jar.cookie } : undefined) }) }));

const BOM = String.fromCharCode(0xfeff);
const env = { FINLENS_PRO_MEMBERS: " abc , def ", FINLENS_INDICATOR_MEMBERS: "def" };

describe("entitlementsFor", () => {
  it("gives nothing without a session, and no paid plan to a demo login", () => {
    expect(entitlementsFor(null, env)).toEqual(NO_ACCESS);
    expect(entitlementsFor({ sub: "abc", demo: true, exp: 0 }, env)).toEqual({ signedIn: true, pro: false, indicators: false });
  });
  it("reads each plan's member list", () => {
    expect(entitlementsFor({ sub: "abc", demo: false, exp: 0 }, env)).toEqual({ signedIn: true, pro: true, indicators: false });
    expect(entitlementsFor({ sub: "def", demo: false, exp: 0 }, env)).toEqual({ signedIn: true, pro: true, indicators: true });
    expect(entitlementsFor({ sub: "zzz", demo: false, exp: 0 }, env)).toEqual({ signedIn: true, pro: false, indicators: false });
    expect(entitlementsFor({ sub: "abc", demo: false, exp: 0 }, {})).toEqual({ signedIn: true, pro: false, indicators: false });
  });
});

describe("csv", () => {
  it("quotes only when needed", () => {
    expect(csvField("a,b")).toBe('"a,b"');
    expect(csvField('say "hi"')).toBe('"say ""hi"""');
    expect(csvField(null)).toBe("");
    expect(toCsv(["a"], [[1]])).toBe(`${BOM}a\r\n1\r\n`);
  });
});

describe("GET /api/pro/export", () => {
  afterEach(() => {
    jar.cookie = undefined;
    vi.unstubAllEnvs();
  });

  it("answers 401 signed out, 403 without the plan, CSV with it", async () => {
    const { GET } = await import("../app/api/pro/export/route");
    expect((await GET()).status).toBe(401);
    expect(SESSION_COOKIE).toBe("fl_session");
    jar.cookie = await signSession({ sub: "member-hash", demo: false });
    expect((await GET()).status).toBe(403);
    vi.stubEnv("FINLENS_PRO_MEMBERS", "member-hash");
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/csv");
    const bytes = new Uint8Array(await res.clone().arrayBuffer());
    expect([...bytes.slice(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
    const body = (await res.text()).replace(BOM, "");
    expect(body.split("\r\n")[0]).toBe("code,name,type,ter_pct,total_cost_pct,estimate,risk_level,as_of,status,source");
    expect(body).toContain("KFUS-A");
  });
});

describe("Premium and Enterprise members", () => {
  const env = { FINLENS_PREMIUM_MEMBERS: "prem", FINLENS_ENTERPRISE_MEMBERS: " ent ,x" };
  const s = (sub: string, demo = false) => ({ sub, demo, exp: 0 });

  it("reads each plan from its own env list", () => {
    expect(memberPlansFor(s("prem"), env)).toEqual({ premium: true, enterprise: false });
    expect(memberPlansFor(s("ent"), env)).toEqual({ premium: false, enterprise: true });
    expect(memberPlansFor(s("zzz"), env)).toEqual({ premium: false, enterprise: false });
  });

  it("Enterprise has at least Professional rights; Premium opens nothing until its rights are confirmed", () => {
    expect(entitlementsFor(s("ent"), env).pro).toBe(true);
    expect(entitlementsFor(s("prem"), env)).toEqual({ signedIn: true, pro: false, indicators: false });
  });

  it("no plan for signed-out or demo sessions", () => {
    expect(memberPlansFor(null, env)).toEqual({ premium: false, enterprise: false });
    expect(memberPlansFor(s("ent", true), env)).toEqual({ premium: false, enterprise: false });
    expect(entitlementsFor(s("ent", true), env).pro).toBe(false);
  });
});
