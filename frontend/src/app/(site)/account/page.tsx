import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";

import { LogoutButton } from "@/components/finlens/account/LogoutButton";
import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { EmptyState } from "@/components/finlens/app/States";
import { ACCESS_LABEL, hasRights, isTrinityRoom, ROOM_STATUS_LABEL, roomHref } from "@/lib/community";
import { publicRooms, roomRightsFor } from "@/lib/communityRooms";
import { thaiDate } from "@/lib/dataStatus";
import { entitlementsFor, memberPlansFor } from "@/lib/entitlement";
import { BY_CONTRACT, RIGHTS_PENDING } from "@/lib/plans";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const metadata: Metadata = {
  title: "บัญชีสมาชิก | FinLens AI",
  description: "สิทธิสมาชิกปัจจุบัน การเชื่อมต่อ LINE และการจัดการบัญชี",
};

export const dynamic = "force-dynamic";

/**
 * Account (brief V2 §4): the member's current rights first, then LINE and account settings. Rights
 * come from the server check (lib/entitlement.ts), never from the page. There is no member database:
 * the account is the LINE login, and FinLens keeps only the hashed LINE id in the session cookie.
 */
export default async function AccountPage() {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  const access = entitlementsFor(session);
  const member = memberPlansFor(session);
  // the rooms this person's rights reach (brief V3 §3: Account → ห้องที่ผู้ใช้มีสิทธิเข้าร่วม); Trinity rooms are an idea only
  const rights = roomRightsFor(session);
  const myRooms = publicRooms().filter((r) => !isTrinityRoom(r) && hasRights(r.access, rights));

  if (!session) {
    return (
      <AppShell>
        <PageHeader label="บัญชีสมาชิก" title="สิทธิของคุณ" mark="ในที่เดียว" text="เข้าสู่ระบบด้วย LINE เพื่อดูสิทธิสมาชิกและจัดการบัญชี" pose="shield" />
        <EmptyState title="ยังไม่ได้เข้าสู่ระบบ" text="FinLens ใช้บัญชี LINE เป็นบัญชีสมาชิก ไม่ต้องตั้งรหัสผ่านใหม่" pose="shield" action={{ href: "/login?next=/account", label: "เข้าสู่ระบบด้วย LINE" }} />
      </AppShell>
    );
  }

  const plans = [
    { name: "Free", on: true, text: "เครื่องมือพื้นฐานทั้งหมด" },
    { name: "Premium", on: member.premium, text: RIGHTS_PENDING },
    { name: "Professional", on: access.pro, text: member.enterprise ? "ได้จากแพ็กเกจ Enterprise · Research Watchlist พร้อม Export" : "Research Watchlist พร้อม Export" },
    { name: "Enterprise", on: member.enterprise, text: `อย่างน้อยเท่า Professional ${BY_CONTRACT}` },
    { name: "Trinity Indicators", on: access.indicators, text: "เครื่องมือจากพาร์ตเนอร์ (เมื่อเปิดขาย)" },
  ];

  return (
    <AppShell>
      <PageHeader label="บัญชีสมาชิก" title="สิทธิของคุณ" mark="ในที่เดียว" text="สิทธิสมาชิกปัจจุบัน การเชื่อมต่อ LINE และการจัดการบัญชี สิทธิตรวจจากเซิร์ฟเวอร์ทุกครั้ง" pose="shield" />

      <section aria-labelledby="rights-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="rights-title" className="m-0 text-[20px] font-bold">
          สิทธิสมาชิกปัจจุบัน
        </h2>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {plans.map((p) => (
            <li key={p.name} className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 ${p.on ? "border-brand/40 bg-brand-soft" : "border-line"}`}>
              <span className="flex flex-col">
                <b className="text-ink">{p.name}</b>
                <span className="text-[13.5px] text-ink-muted">{p.text}</span>
              </span>
              <span className={`text-[14px] font-bold ${p.on ? "text-brand" : "text-ink-muted"}`}>{p.on ? "ใช้งานได้" : "ยังไม่มีสิทธิ"}</span>
            </li>
          ))}
        </ul>
        {session.demo && <p className="m-0 text-[13.5px] text-ink-muted">บัญชีทดลอง (demo) ไม่มีสิทธิแพ็กเกจที่เสียเงิน</p>}
        <Link href="/pricing" className="self-start font-semibold text-brand">
          ดูแพ็กเกจและเปรียบเทียบสิทธิ →
        </Link>
      </section>

      <section aria-labelledby="rooms-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="rooms-title" className="m-0 text-[20px] font-bold">
          ห้อง Community ที่คุณมีสิทธิเข้าร่วม
        </h2>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {myRooms.map((r) => (
            <li key={r.id}>
              <Link href={roomHref(r.id)} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line px-4 py-3 text-ink no-underline hover:border-brand">
                <span className="flex flex-col">
                  <b>{r.name}</b>
                  <span className="text-[13.5px] text-ink-muted">{ACCESS_LABEL[r.access]}</span>
                </span>
                <span className="text-[14px] font-bold text-ink-body">{ROOM_STATUS_LABEL[r.status]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 text-[13.5px] text-ink-muted">ลิงก์เข้าห้องส่งจากเซิร์ฟเวอร์หลังตรวจสิทธิ ไม่ได้อยู่ในหน้านี้</p>
      </section>

      <section aria-labelledby="line-title" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
        <h2 id="line-title" className="m-0 text-[20px] font-bold">
          LINE และการจัดการบัญชี
        </h2>
        <dl className="m-0 flex flex-col">
          <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
            <dt className="text-ink-body">เข้าสู่ระบบด้วย</dt>
            <dd className="m-0 font-semibold text-ink">{session.demo ? "บัญชีทดลอง" : "LINE"}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-b border-line-subtle py-2.5">
            <dt className="text-ink-body">ข้อมูลที่ FinLens เก็บ</dt>
            <dd className="m-0 text-right text-[14.5px] text-ink">รหัส LINE แบบเข้ารหัสทางเดียว (hash) ในคุกกี้เท่านั้น</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-2.5">
            <dt className="text-ink-body">การเข้าสู่ระบบหมดอายุ</dt>
            <dd className="m-0 font-semibold text-ink">{thaiDate(new Date(session.exp * 1000).toISOString().slice(0, 10))}</dd>
          </div>
        </dl>
        <p className="m-0 text-[14px] text-ink-muted">
          รายการกองที่ติดตามเก็บในเบราว์เซอร์นี้เท่านั้น ·{" "}
          <Link href="/privacy#pdpa" className="font-semibold text-brand">
            สิทธิตาม PDPA และการลบข้อมูล
          </Link>
        </p>
        <LogoutButton />
      </section>
    </AppShell>
  );
}
