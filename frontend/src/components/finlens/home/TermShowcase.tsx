"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";

import type { GlossaryTerm } from "@/lib/glossary";

const no = (i: number) => String(i + 1).padStart(2, "0");

/** The tip split into its label and text, as the old term cards showed it. */
function tipParts(t: GlossaryTerm): [string, string | undefined] {
  const lead = "การเติบโตโดยรวม:";
  return t.tip?.startsWith(lead) ? ["การเติบโตโดยรวม", t.tip.slice(lead.length).trim()] : ["ควรรู้", t.tip];
}

/** A neighbouring term in a capsule that runs off the page edge; the whole capsule turns to it. */
function Side({ term, prev, onClick }: { term: GlossaryTerm; prev?: boolean; onClick: () => void }) {
  const Arrow = prev ? ChevronLeft : ChevronRight;
  const lens = (
    <span className="lens-glass flex h-[164px] w-[164px] shrink-0 items-center justify-center rounded-full border border-cloud/10 px-4 text-center text-[16px] font-bold text-ink-body transition duration-base group-hover:text-ink">
      {term.term}
    </span>
  );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={term.term}
      className={`group absolute top-1/2 hidden h-[220px] w-[calc(50%-196px)] -translate-y-1/2 items-center gap-8 bg-cloud/[0.03] text-ink-muted transition duration-base hover:bg-cloud/[0.05] hover:text-ink lg:flex ${
        prev ? "left-0 justify-end rounded-r-full pr-7" : "right-0 justify-start rounded-l-full pl-7"
      }`}
    >
      {prev ? (
        <>
          <Arrow size={26} aria-hidden="true" />
          {lens}
        </>
      ) : (
        <>
          {lens}
          <Arrow size={26} aria-hidden="true" />
        </>
      )}
    </button>
  );
}

/**
 * The glossary group as a showcase: the current term in a large lens, its neighbours in capsules at
 * the page edges, then the section title, a numbered pager, and the term's explanation.
 */
export function TermShowcase({ terms, title }: { terms: GlossaryTerm[]; title: ReactNode }) {
  const [i, setI] = useState(0);
  const n = terms.length;
  const go = (d: number) => setI((i + d + n) % n);
  const t = terms[i];
  const [label, tip] = tipParts(t);

  return (
    <div className="flex flex-col">
      <div className="relative flex items-center justify-center px-5">
        <Side term={terms[(i - 1 + n) % n]} prev onClick={() => go(-1)} />
        <div className="lens-ring relative z-10 aspect-square w-[min(76vw,360px)] rounded-full p-[10px]">
          <div key={t.id} className="lens-glass fade-up flex h-full w-full flex-col items-center justify-center gap-2 rounded-full px-10 text-center">
            <span className="font-logo text-[14px] font-bold tracking-[0.2em] text-gold">{no(i)}</span>
            <h3 className="m-0 text-[28px] font-bold leading-tight text-ink md:text-[32px]">{t.term}</h3>
            {t.en && <span className="text-[14px] text-ink-muted">{t.en}</span>}
          </div>
        </div>
        <Side term={terms[(i + 1) % n]} onClick={() => go(1)} />
      </div>

      {/* phones: arrows under the lens instead of the side capsules */}
      <div className="mt-6 flex items-center justify-center gap-4 lg:hidden">
        {[
          { d: -1, Arrow: ChevronLeft, term: terms[(i - 1 + n) % n] },
          { d: 1, Arrow: ChevronRight, term: terms[(i + 1) % n] },
        ].map(({ d, Arrow, term }) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d)}
            aria-label={term.term}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cloud/30 text-ink-muted transition duration-base hover:border-cloud/70 hover:text-ink"
          >
            <Arrow size={20} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-[1100px] gap-8 px-5 md:px-6 lg:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="flex flex-col gap-2">{title}</div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-3 font-logo text-[14px] font-bold">
            {terms.map((x, k) => (
              <Fragment key={x.id}>
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={x.term}
                  aria-current={k === i ? "true" : undefined}
                  className={`min-h-[44px] min-w-[24px] transition duration-base ${k === i ? "text-ink" : "text-ink-faint hover:text-ink-muted"}`}
                >
                  {no(k)}
                </button>
                {k === i && <span aria-hidden="true" className="h-px w-14 bg-cloud/70 sm:w-24" />}
              </Fragment>
            ))}
          </div>
          <div aria-live="polite">
            <div key={t.id} className="fade-up flex flex-col gap-3">
              <p className="m-0 text-[16px] leading-[1.8] text-ink-body">{t.text}</p>
              {tip && (
                <p className="m-0 rounded-card border border-cloud/10 bg-surface px-4 py-3 text-[14px] text-ink-body">
                  <b className="text-gold">{label}:</b> {tip}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
