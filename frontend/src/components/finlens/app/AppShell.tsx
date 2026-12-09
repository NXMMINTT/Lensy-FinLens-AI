import { cookies } from "next/headers";

import Link from "next/link";

import { DISCLAIMER, RISK_NOTE } from "@/lib/disclaimer";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

import { LandingHeader } from "../LandingHeader";
import { LandingFooter } from "../LandingSections";
import { AppSidebar } from "./AppSidebar";
import { AppTabBar } from "./AppTabBar";

/** Frame for the dashboard pages: header, content, footer with the disclaimer, phone tab bar. */
// sampleNote is kept so pages can still say whether they show sample data; the label itself is on the page
export async function AppShell({ children }: { children: React.ReactNode; sampleNote?: boolean }) {
  // pages are open without a login now, so the header asks whether this visitor is signed in
  const signedIn = (await verifySession((await cookies()).get(SESSION_COOKIE)?.value)) !== null;
  return (
    <div className="overflow-x-clip text-ink">
      <LandingHeader signedIn={signedIn} inApp />
      {/* desktop: every feature in a left menu (the top bar can no longer hold them all) */}
      <main className="min-h-[70svh] bg-page pb-24 md:pb-0 lg:flex">
        <AppSidebar />
        <div className="mx-auto flex w-full min-w-0 max-w-[1100px] flex-col gap-6 px-4 py-8 md:px-6 md:py-10 lg:px-10">
          {children}
          {/* every app page, phones included: not advice, the investment risk, the PDPA page and the Trust Center */}
          <p className="m-0 border-t border-line pt-4 text-[12.5px] leading-relaxed text-ink-muted">
            {DISCLAIMER} · {RISK_NOTE} ·{" "}
            <Link href="/privacy#risk" className="font-semibold text-ink-body underline-offset-2 hover:underline">
              ข้อกำหนด ความเสี่ยง และความเป็นส่วนตัว (PDPA)
            </Link>{" "}
            ·{" "}
            <Link href="/trust" className="font-semibold text-ink-body underline-offset-2 hover:underline">
              Trust Center
            </Link>
          </p>
        </div>
      </main>
      {/* phones: no footer inside the app (the tab bar is the way around; ☰ links the privacy page) */}
      <div className="hidden md:block">
        <LandingFooter />
      </div>
      <AppTabBar />
    </div>
  );
}
