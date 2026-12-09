"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { GLOSSARY, type GlossaryTerm } from "@/lib/glossary";

const BY_ID = new Map<string, GlossaryTerm>(GLOSSARY.flatMap((g) => g.terms.map((t) => [t.id, t] as const)));

/** The glossary entry for an id, or undefined (an unknown id renders nothing). */
export function glossaryTerm(id: string): GlossaryTerm | undefined {
  return BY_ID.get(id);
}

/**
 * A small "?" next to a figure or label (brief 06): tapping it opens the term's plain-Thai meaning
 * right there, so nobody has to leave the fund page to look it up. Links to the full glossary entry
 * and to asking Lensy. General knowledge only, never a fund's figure.
 */
export function GlossaryTip({ id, label }: { id: string; label?: string }) {
  const term = BY_ID.get(id);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (!term) return null;
  const name = label ?? term.en?.split(":")[0] ?? term.term;

  return (
    <span ref={box} className="relative inline-flex align-middle">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${name} คืออะไร`}
        className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full border border-line border border-line px-1 text-[12px] font-bold leading-none text-ink hover:bg-brand hover:text-white"
      >
        ?
      </button>
      {open && (
        <span
          id={panelId}
          role="dialog"
          aria-label={term.term}
          className="absolute left-1/2 top-full z-40 mt-2 flex w-[min(300px,80vw)] -translate-x-1/2 flex-col gap-1.5 rounded-2xl border border-line bg-surface p-3.5 text-left text-[14px] font-normal leading-relaxed text-ink-body shadow-[0_12px_32px_rgb(var(--shadow)/.18)]"
        >
          <b className="text-[15px] text-ink">
            {term.term}
            {term.en && <span className="font-normal text-ink-muted"> · {term.en}</span>}
          </b>
          <span>{term.text}</span>
          {term.tip && <span className="rounded-lg bg-sun-soft px-2 py-1 text-[13px] text-sun-ink">{term.tip}</span>}
          <span className="flex flex-wrap gap-x-3 pt-0.5 text-[13px]">
            <Link href={`/glossary#${term.id}`} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              ดูในคลังศัพท์
            </Link>
            <Link href={`/chat?q=${encodeURIComponent(term.ask)}`} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              ถามน้อง Lensy
            </Link>
          </span>
          <span className="text-[11.5px] text-ink-faint">ความรู้ทั่วไป ไม่ใช่ข้อมูลของกองใดกองหนึ่ง</span>
        </span>
      )}
    </span>
  );
}
