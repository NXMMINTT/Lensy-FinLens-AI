import Link from "next/link";

import { chapterTitle, LEARN } from "@/lib/learn";

import { FinLensMark } from "../Logo";

/**
 * "คำถามที่ควรรู้ก่อนลงทุน": the question groups of /learn as chips (each opens its group) and a
 * button to the whole list. Used on the home page (tall, in a grid) and the menu page (wide).
 */
/** `quiet`: the dark home page's panel and an outlined button, so the red stays for the main action. */
export function LearnCard({ wide = false, quiet = false }: { wide?: boolean; quiet?: boolean }) {
  return (
    <div
      className={`flex gap-4 rounded-card p-5 ${quiet ? "panel md:p-6" : "bg-gradient-to-br from-brand-soft to-surface"} ${
        wide ? "flex-col md:flex-row md:items-center md:gap-6" : "flex-col gap-3"
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <FinLensMark size={36} />
          <h3 className="m-0 text-[19px] font-bold leading-snug">คำถามที่ควรรู้ก่อนลงทุน</h3>
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {LEARN.map((g) => (
            <li key={g.id}>
              <Link
                href={`/learn/${g.id}`}
                className="inline-flex rounded-full border border-line bg-surface px-2.5 py-1 text-[14px] text-ink-body no-underline hover:border-brand hover:text-brand"
              >
                {chapterTitle(g)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Link
        href="/learn"
        className={`inline-flex min-h-[44px] shrink-0 items-center justify-center px-6 font-bold no-underline ${
          quiet
            ? "rounded-full border border-cloud/50 text-[14px] font-semibold text-ink transition duration-base hover:border-cloud hover:bg-cloud hover:text-obsidian"
            : "rounded-btn bg-brand text-white hover:bg-brand-dark"
        } ${wide ? "" : "mt-auto"}`}
      >
        ดูทั้งหมด
      </Link>
    </div>
  );
}
