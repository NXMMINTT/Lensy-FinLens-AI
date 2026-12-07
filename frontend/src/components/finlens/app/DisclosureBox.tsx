import Link from "next/link";

import type { Disclosure } from "@/lib/disclosures";
import { COMPLIANCE_DRAFT, trustHref, trustSection } from "@/lib/trust";

/** A feature's disclosure, shown before it is used, with a link to its Trust Center section. */
export function DisclosureBox({ d }: { d: Disclosure }) {
  const section = trustSection(d.trustId);
  return (
    <aside aria-label={d.title} className="flex flex-col gap-2 rounded-2xl border border-gold/40 bg-gold-soft/50 p-4 md:p-5">
      <span className="flex flex-wrap items-center gap-2">
        <b className="text-[16px] text-ink">{d.title}</b>
        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{COMPLIANCE_DRAFT}</span>
      </span>
      <ul className="m-0 flex flex-col gap-1 pl-5 text-[14px] leading-relaxed text-ink-body">
        {d.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {section && (
        <Link href={trustHref(section.id)} className="self-start text-[14px] font-semibold text-brand">
          อ่านเพิ่มใน Trust Center: {section.title} →
        </Link>
      )}
    </aside>
  );
}
