"use client";

import { useState } from "react";

import { COMMUNITY_NOT_ADVICE, COMMUNITY_RULES, COMMUNITY_SCAM_WARNINGS, COMMUNITY_SCOPE, COMPLIANCE_DRAFT } from "@/lib/legal";

/**
 * The rules and scope, with the tick that has to come before any join button (brief V2 §5). The
 * tick only works on this screen: nothing is saved, sent or remembered.
 */
export function CommunityRules({ agreed, onAgree }: { agreed: boolean; onAgree: (v: boolean) => void }) {
  return (
    <section id="join" aria-labelledby="rules-title" className="flex scroll-mt-24 flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:p-6">
      <span className="flex flex-wrap items-center gap-2">
        <h2 id="rules-title" className="m-0 text-[20px] font-bold">
          กติกาและขอบเขตเนื้อหา
        </h2>
        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[12px] font-bold text-gold-ink">{COMPLIANCE_DRAFT}</span>
      </span>
      <ol className="m-0 flex flex-col gap-1.5 pl-5 text-[15px] text-ink-body">
        {COMMUNITY_RULES.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
      <p className="m-0 rounded-xl bg-brand-tint px-3 py-2 text-[14px] text-ink-body">{COMMUNITY_SCOPE}</p>
      <div role="note" aria-labelledby="scam-title" className="flex flex-col gap-1.5 rounded-xl border border-gold/40 bg-gold-soft px-3 py-3">
        <h3 id="scam-title" className="m-0 text-[15.5px] font-bold text-gold-ink">
          ระวังการหลอกลงทุน
        </h3>
        <ul className="m-0 flex flex-col gap-1 pl-5 text-[14px] text-ink-body">
          {COMMUNITY_SCAM_WARNINGS.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>
      <p className="m-0 text-[14px] font-semibold text-ink">{COMMUNITY_NOT_ADVICE}</p>
      <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] font-semibold text-ink">
        <input type="checkbox" checked={agreed} onChange={(e) => onAgree(e.target.checked)} className="h-5 w-5 accent-brand" />
        อ่านกติกาและข้อควรระวังแล้ว และจะทำตาม
      </label>
      <p className="m-0 text-[12.5px] text-ink-muted">การติ๊กนี้ไม่ได้บันทึกหรือส่งข้อมูลใดของคุณ</p>
    </section>
  );
}

/** One room by its link: the rules, the tick, then the join button. */
export function CommunityJoin({ url }: { url: string }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <CommunityRules agreed={agreed} onAgree={setAgreed} />
      {url && agreed ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center self-start rounded-full bg-linegreen px-6 font-bold text-obsidian no-underline hover:bg-linegreen-hover"
        >
          เข้าร่วมชุมชนฟรีผ่าน LINE
        </a>
      ) : (
        <span aria-disabled="true" className="inline-flex min-h-[48px] items-center justify-center self-start rounded-full bg-line px-6 font-bold text-ink-muted">
          {url ? "ติ๊กยอมรับกติกาก่อนเข้าร่วม" : "ชุมชนยังไม่เปิด จะประกาศผ่าน LINE ของน้อง Lensy"}
        </span>
      )}
    </div>
  );
}
