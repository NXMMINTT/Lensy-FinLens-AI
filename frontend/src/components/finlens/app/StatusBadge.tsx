"use client";

import { usePathname } from "next/navigation";

import { STATUS_LABEL, statusOf, type PageStatus } from "@/lib/sitemap";

const CLASS: Record<PageStatus, string> = {
  working: "bg-brand-soft text-brand",
  prototype: "bg-gold-soft text-gold-ink",
  roadmap: "bg-line-subtle text-ink-muted",
};

/** Working Feature / Prototype / Roadmap chip. With no `status`, uses this page's entry in lib/sitemap.ts. */
export function StatusBadge({ status, className = "" }: { status?: PageStatus; className?: string }) {
  const path = usePathname();
  const s = status ?? statusOf(path);
  if (!s) return null;
  const l = STATUS_LABEL[s];
  return (
    <span title={l.text} className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-bold ${CLASS[s]} ${className}`}>
      {l.en} · {l.th}
    </span>
  );
}
