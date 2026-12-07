/**
 * Paid access, checked on the server only (brief checklist: ตรวจสิทธิสมาชิกจาก Backend). There is no
 * member database: the team lists who has each plan by the hashed LINE id the session cookie already
 * holds (lib/session.ts hashUserId), in env variables, comma separated:
 *
 *   FINLENS_PRO_MEMBERS=<hash>,<hash>         Professional (Export, Evidence Report)
 *   FINLENS_INDICATOR_MEMBERS=<hash>,<hash>   Trinity Indicators (once they are for sale)
 *   FINLENS_PREMIUM_MEMBERS=<hash>,<hash>     Premium (its rights are not confirmed yet, so it opens nothing more)
 *   FINLENS_ENTERPRISE_MEMBERS=<hash>,<hash>  Enterprise: at least everything Professional has, by contract
 *
 * Nothing on the page decides access; the API checks again on every request. A demo login never has
 * a paid plan.
 */
import type { Session } from "./session";

export type Entitlements = { signedIn: boolean; pro: boolean; indicators: boolean };

export const NO_ACCESS: Entitlements = { signedIn: false, pro: false, indicators: false };

function members(raw: string | undefined): Set<string> {
  return new Set((raw ?? "").split(",").map((s) => s.trim()).filter(Boolean));
}

export function entitlementsFor(session: Session | null, env: Record<string, string | undefined> = process.env): Entitlements {
  if (!session) return NO_ACCESS;
  if (session.demo) return { signedIn: true, pro: false, indicators: false };
  return {
    signedIn: true,
    pro: members(env.FINLENS_PRO_MEMBERS).has(session.sub) || members(env.FINLENS_ENTERPRISE_MEMBERS).has(session.sub),
    indicators: members(env.FINLENS_INDICATOR_MEMBERS).has(session.sub),
  };
}

/** Which member plans a session holds (the account page lists them); rights still come from entitlementsFor. */
export type MemberPlans = { premium: boolean; enterprise: boolean };

export function memberPlansFor(session: Session | null, env: Record<string, string | undefined> = process.env): MemberPlans {
  if (!session || session.demo) return { premium: false, enterprise: false };
  return {
    premium: members(env.FINLENS_PREMIUM_MEMBERS).has(session.sub),
    enterprise: members(env.FINLENS_ENTERPRISE_MEMBERS).has(session.sub),
  };
}

/** One CSV field: quoted when it holds a comma, quote or line break (RFC 4180). */
export function csvField(v: string | number | null): string {
  const s = v === null ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(header: string[], rows: (string | number | null)[][]): string {
  // BOM so Excel opens the Thai text as UTF-8
  return String.fromCharCode(0xfeff) + [header, ...rows].map((r) => r.map(csvField).join(",")).join("\r\n") + "\r\n";
}
