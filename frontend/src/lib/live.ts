/**
 * Live & Community (brief: สาธิตเครื่องมือและเชื่อมกลุ่มผู้ใช้งาน). Live sessions are listed here once
 * the team schedules them; until then the list is empty and the page says so. Browser-safe.
 */
export type LiveSession = {
  id: string;
  title: string;
  /** ISO date-time */
  startsAt: string;
  host: string;
  /** the FinLens tool shown, e.g. "/compare" */
  tool: string;
  /** where to watch (LINE / YouTube …) */
  url: string;
};

export const LIVE_SESSIONS: LiveSession[] = [];

/** Sessions still to come, soonest first. */
export function upcoming(sessions: LiveSession[], now = Date.now()): LiveSession[] {
  return sessions.filter((s) => Date.parse(s.startsAt) >= now).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}
