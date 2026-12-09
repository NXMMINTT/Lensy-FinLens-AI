"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isProfessionalPath } from "@/lib/sitemap";

/**
 * Investor / Professional on one site (brief V2 checklist 9): two halves of one switch. Investor goes
 * to the fund hub; Professional to the Professional Desk, in the brief's muted gold.
 */
export function AudienceSwitch({ className = "" }: { className?: string }) {
  const pro = isProfessionalPath(usePathname());
  const half = "inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[13.5px] font-bold no-underline transition";
  return (
    <nav aria-label="เลือกพื้นที่ใช้งาน" className={`items-center gap-0.5 rounded-full bg-line-subtle p-0.5 ${className}`}>
      <Link href="/funds" aria-current={pro ? undefined : "page"} className={`${half} ${pro ? "text-ink-muted hover:text-brand" : "bg-surface text-brand shadow-sm"}`}>
        Investor
      </Link>
      <Link href="/pro" aria-current={pro ? "page" : undefined} className={`${half} ${pro ? "bg-gold text-obsidian shadow-sm" : "text-ink-muted hover:text-gold-ink"}`}>
        Professional
      </Link>
    </nav>
  );
}
