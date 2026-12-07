import type { Metadata } from "next";
import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { PageHeader } from "@/components/finlens/app/PageHeader";
import { StatusBadge } from "@/components/finlens/app/StatusBadge";
import { SITEMAP, STATUS_LABEL, type PageStatus } from "@/lib/sitemap";

export const metadata: Metadata = {
  title: "เมนูทั้งหมด | FinLens AI",
  description: "ทุกหน้าของ FinLens AI แยกตามหมวด พร้อมสถานะว่าใช้งานได้จริง เป็นต้นแบบ หรืออยู่ในแผนงาน",
};

/** The phone's "more" menu (brief V2 sitemap 05): every page by group, each with its status. */
export default function MenuPage() {
  return (
    <AppShell>
      <PageHeader label="เมนูเพิ่มเติม" title="ทุกหน้าของ FinLens" mark="ในที่เดียว" text="แยกตามหมวด และบอกสถานะของแต่ละหน้าตรง ๆ ว่าใช้งานได้จริง เป็นต้นแบบ หรืออยู่ในแผนงาน" pose="wave" />

      <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-3" aria-label="ความหมายของสถานะ">
        {(Object.keys(STATUS_LABEL) as PageStatus[]).map((s) => (
          <li key={s} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-3.5">
            <StatusBadge status={s} className="self-start" />
            <span className="text-[13.5px] text-ink-body">{STATUS_LABEL[s].text}</span>
          </li>
        ))}
      </ul>

      {SITEMAP.map((g) => (
        <section key={g.id} aria-labelledby={`menu-${g.id}`} className="flex flex-col gap-3">
          <h2 id={`menu-${g.id}`} className="m-0 flex flex-wrap items-baseline gap-2 text-[20px] font-bold">
            {g.title}
            {g.audience && <span className="text-[13px] font-semibold text-ink-muted">{g.audience === "professional" ? "สำหรับมืออาชีพและสมาชิก" : "สำหรับนักลงทุน"}</span>}
          </h2>
          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {g.pages
              .filter((p) => p.menu !== false)
              .map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="flex min-h-[56px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-4 py-3 font-semibold text-ink no-underline hover:border-brand hover:text-brand"
                  >
                    {p.label}
                    <StatusBadge status={p.status} />
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </AppShell>
  );
}
