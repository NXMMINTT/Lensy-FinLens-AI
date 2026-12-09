"use client";

import { useEffect, useRef, useState } from "react";

export type FundTab = { id: string; label: string; content: React.ReactNode };

/**
 * Fund OneView tabs (brief 03): one fund page, its data split into tabs, so fees, risk, news and
 * sources never mean leaving the page. Every panel is rendered on the server; the tabs only show one
 * at a time. The tab follows the URL hash (#fees, #risks …), so links can open a given tab, and old
 * section links (#fees, #risks, #returns, #redemption, #reference) still land on the right one.
 */
export function FundTabs({ tabs, aliases = {} }: { tabs: FundTab[]; aliases?: Record<string, string> }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      const id = aliases[h] ?? h;
      if (tabs.some((t) => t.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs, aliases]);

  function choose(id: string) {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const t = tabs[(next + tabs.length) % tabs.length];
    choose(t.id);
    listRef.current?.querySelector<HTMLButtonElement>(`#tab-${t.id}`)?.focus();
  }

  return (
    <div className="flex flex-col gap-5">
      <div
        ref={listRef}
        role="tablist"
        aria-label="ข้อมูลของกองนี้"
        className="sticky top-[72px] z-10 -mx-4 flex gap-2 overflow-x-auto bg-page/95 px-4 py-3 backdrop-blur [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-[44px] shrink-0 rounded-full border px-5 text-[15px] transition duration-base ${
                on ? "border-ink bg-ink font-bold text-surface" : "border-line font-semibold text-ink-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {/* a panel not shown gets the hidden attribute and the "hidden" class: a display class such as
          "flex" would override the attribute alone and show every panel at once */}
      {tabs.map((t) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={t.id !== active} className={t.id === active ? "flex flex-col gap-6" : "hidden"}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
