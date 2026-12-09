"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP = "(min-width: 1024px)";

/**
 * Feature card (heading + numbered steps) next to a phone that shows each step. On desktop the row
 * stays pinned while the page scrolls past, and each stretch of scrolling moves to the next step,
 * sliding the matching screen up. On smaller screens the steps are tappable.
 */
export function ScrollSteps({
  head,
  steps,
  visuals,
  decor,
  backdrop,
}: {
  head: React.ReactNode;
  steps: [string, string][];
  /** one screen per step */
  visuals: React.ReactNode[];
  /** stays put beside the screens (the mascot) */
  decor?: React.ReactNode;
  /** decoration behind the whole pinned row (fills the empty space on wide screens) */
  backdrop?: React.ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const outer = useRef<HTMLDivElement>(null);

  // progress through the tall wrapper → step index
  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el || !window.matchMedia(DESKTOP).matches) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setCurrent(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [steps.length]);

  const pick = (i: number) => {
    const el = outer.current;
    if (el && window.matchMedia(DESKTOP).matches) {
      // scroll to the middle of that step's stretch; the scroll handler does the rest
      const total = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / steps.length) * total;
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    } else {
      setCurrent(i);
    }
  };

  return (
    <div ref={outer} className="w-full lg:h-[220vh]">
      <div className="relative isolate flex flex-wrap items-center justify-center gap-12 px-5 py-14 md:px-6 lg:sticky lg:top-[66px] lg:h-[calc(100svh-66px)] lg:flex-nowrap lg:py-0">
        {backdrop}
        <div className="relative flex min-w-0 flex-[0_1_460px] flex-col gap-4">
          <span className="font-logo text-[14px] font-bold tracking-[0.2em] text-gold">{`0${current + 1} / 0${steps.length}`}</span>
          {head}
          <ol className="m-0 mt-2 flex list-none flex-col p-0">
            {steps.map(([title, body], i) => {
              const on = i === current;
              return (
                <li key={title}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(i)}
                    className={`flex w-full cursor-pointer gap-4 border-l-2 py-4 pl-5 pr-3 text-left font-[inherit] text-ink transition duration-base ${
                      on ? "border-gold bg-cloud/[0.04]" : "border-cloud/10 hover:border-cloud/30"
                    }`}
                  >
                    <span
                      className={`shrink-0 pt-0.5 font-logo text-[14px] font-bold transition-colors ${on ? "text-gold" : "text-ink-faint"}`}
                    >
                      {`0${i + 1}`}
                    </span>
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="block text-[14px] text-ink-muted">{body}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative">
          {/* all screens share one grid cell; the current one slides up into place */}
          <div className="grid place-items-center">
            {visuals.map((v, i) => (
              <div
                key={i}
                aria-hidden={i !== current}
                className={`[grid-area:1/1] transition-all duration-slow motion-reduce:transition-none ${
                  i === current ? "translate-y-0 opacity-100" : `pointer-events-none opacity-0 ${i < current ? "-translate-y-10" : "translate-y-10"}`
                }`}
              >
                {v}
              </div>
            ))}
          </div>
          {decor}
        </div>
      </div>
    </div>
  );
}

/** Phone frame for the chat screens (an illustration: hidden from screen readers). */
export function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative box-border h-[540px] w-[290px] shrink-0 rounded-[46px] bg-obsidian p-2.5 shadow-[0_40px_80px_rgb(var(--shadow)/.6),inset_0_0_0_1px_rgb(var(--v5-cloud)/.18)] lg:h-[min(540px,calc(100svh-120px))]"
    >
      {/* notch */}
      <span className="absolute left-1/2 top-[18px] z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[rgb(var(--shadow))]" />
      <div className="theme-dark flex h-full flex-col overflow-hidden rounded-[37px] border border-cloud/10 text-xs leading-snug">{children}</div>
    </div>
  );
}
