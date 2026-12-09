import { ChevronDown, Info } from "lucide-react";
import Link from "next/link";

import type { Disclosure } from "@/lib/disclosures";
import { COMPLIANCE_DRAFT, trustHref, trustSection } from "@/lib/trust";

/**
 * A feature's disclosure, shown before it is used: one line (title and the short version) that opens
 * to the full points and the link to its Trust Center section. Closed by default so the feature
 * itself stays near the top; the points are always in the page for screen readers.
 */
export function DisclosureBox({ d }: { d: Disclosure }) {
  const section = trustSection(d.trustId);
  return (
    <details className="group rounded-card border border-line border-l-2 border-l-gold/70 bg-surface">
      <summary className="flex min-h-[52px] cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 md:px-5 [&::-webkit-details-marker]:hidden">
        <Info size={17} aria-hidden="true" className="shrink-0 text-gold-ink" />
        <b className="text-[15px] text-ink">{d.title}</b>
        {d.short && <span className="text-[14px] text-ink-muted max-md:hidden">{d.short}</span>}
        <span className="ml-auto inline-flex items-center gap-1 text-[14px] font-semibold text-ink-body group-hover:text-ink">
          <span className="group-open:hidden">อ่านเพิ่ม</span>
          <span className="hidden group-open:inline">ย่อ</span>
          <ChevronDown size={16} aria-hidden="true" className="transition-transform duration-base group-open:rotate-180" />
        </span>
      </summary>
      <div className="flex flex-col gap-2 border-t border-line px-4 pb-4 pt-3 md:px-5">
        <span className="self-start rounded-full border border-gold/40 px-2.5 py-0.5 text-[13px] font-semibold text-gold-ink">{COMPLIANCE_DRAFT}</span>
        <ul className="m-0 flex flex-col gap-1 pl-5 text-[14px] leading-relaxed text-ink-body">
          {d.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {section && (
          <Link href={trustHref(section.id)} className="self-start text-[14px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            อ่านเพิ่มใน Trust Center: {section.title} →
          </Link>
        )}
      </div>
    </details>
  );
}
