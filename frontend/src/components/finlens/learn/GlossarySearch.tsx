"use client";

import Link from "next/link";
import { useState } from "react";

import { GLOSSARY } from "@/lib/glossary";

const TERMS = GLOSSARY.flatMap((g) => g.terms.map((t) => ({ ...t, group: g.title })));
const SUGGEST = ["NAV", "TER", "RSI", "ฟีดเดอร์", "ความเสี่ยง"];

/** Search the glossary in place (FinLens Academy): matches the Thai term, the English name and the text. */
export function GlossarySearch() {
  const [q, setQ] = useState("");
  const want = q.trim().toLowerCase();
  const hits = want ? TERMS.filter((t) => `${t.term} ${t.en ?? ""} ${t.text}`.toLowerCase().includes(want)).slice(0, 6) : [];

  return (
    <div className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="glossary-q">
        ค้นหาคำศัพท์
      </label>
      <input
        id="glossary-q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="ค้นหา NAV, TER, RSI และศัพท์อื่น ๆ"
        className="min-h-[48px] w-full rounded-full border border-line bg-surface px-5 text-[16px] text-ink placeholder:text-ink-faint focus:border-brand"
      />
      {!want && (
        <span className="flex flex-wrap gap-1.5">
          {SUGGEST.map((s) => (
            <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full border border-line px-3 py-1 text-[13.5px] text-ink-body hover:border-brand hover:text-brand">
              {s}
            </button>
          ))}
        </span>
      )}
      {want && hits.length === 0 && <p className="m-0 text-[14px] text-ink-muted">ยังไม่มีคำนี้ในคลังศัพท์ ลองถามน้อง Lensy ได้ค่ะ</p>}
      {hits.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
          {hits.map((t) => (
            <li key={t.id} className="rounded-2xl border border-line bg-surface p-3.5">
              <Link href={`/glossary#${t.id}`} className="font-bold text-ink no-underline hover:text-brand">
                {t.term}
                {t.en && <span className="font-normal text-ink-muted"> · {t.en}</span>}
              </Link>
              <p className="m-0 mt-1 text-[14.5px] text-ink-body">{t.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
