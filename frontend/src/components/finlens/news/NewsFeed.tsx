"use client";

import Link from "next/link";
import { useState } from "react";

import { NEWS_FILTERS, newsHref, subjectLinks, type KnownAssets, type NewsFilter, type NewsItem } from "@/lib/news";

import { useWatchlist } from "../watchlist/useWatchlist";

const KIND_LABEL: Record<NewsItem["kind"], string> = { stock: "หุ้น", fund: "กองทุน", economy: "เศรษฐกิจ" };

/** The assets an item is about, each linked to its fund or stock page (an unknown one stays plain text). */
export function SubjectLinks({ n, known }: { n: NewsItem; known: KnownAssets }) {
  const links = subjectLinks(n, known);
  if (links.length === 0) return null;
  return (
    <span className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-ink-body">
      เกี่ยวกับ:
      {links.map((l) =>
        l.href ? (
          <Link key={l.label} href={l.href} className="inline-flex min-h-[32px] items-center rounded-full border border-line px-2.5 font-semibold text-ink-body no-underline transition duration-base hover:border-ink/40 hover:text-ink">
            {l.label}
          </Link>
        ) : (
          <span key={l.label} className="px-1">
            {l.label}
          </span>
        ),
      )}
    </span>
  );
}

function NewsCard({ n, known }: { n: NewsItem; known: KnownAssets }) {
  const fund = n.kind === "fund" ? n.subjects[0] : undefined;
  return (
    <li className="flex flex-col gap-2.5 rounded-card border border-line bg-surface p-4 md:p-5">
      <span className="self-start rounded-full border border-line px-2.5 py-0.5 text-[13px] font-semibold text-ink-muted">
        {KIND_LABEL[n.kind]}
      </span>
      <SubjectLinks n={n} known={known} />
      <Link href={newsHref(n.id)} className="text-[18px] font-bold leading-snug text-ink no-underline hover:underline hover:decoration-ink/30 hover:underline-offset-4">
        {n.title}
      </Link>
      <p className="m-0 rounded-btn border-l-2 border-gold/70 bg-ink/[0.03] px-3 py-2 text-[14px] text-ink-body">
        <b className="text-ink">สิ่งที่ต้องรู้:</b> {n.whatToKnow}
      </p>
      <span className="text-[12.5px] text-ink-muted">
        {n.sourceName} · เผยแพร่ {new Date(n.publishedAt).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" })} · {n.license}
      </span>
      <span className="flex flex-wrap gap-2">
        <a href={n.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 font-semibold text-ink no-underline transition duration-base hover:border-ink/40">
          ตรวจสอบเอกสารต้นทาง ↗
        </a>
        <Link
          href={`/chat?${fund ? `fund=${encodeURIComponent(fund)}&` : ""}q=${encodeURIComponent(`ช่วยอธิบายข่าวนี้: ${n.title}`)}`}
          className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 font-semibold text-ink no-underline transition duration-base hover:border-ink/40"
        >
          ให้ Lensy อธิบายข่าวนี้
        </Link>
      </span>
    </li>
  );
}

/**
 * News Intelligence (brief 08): filters ทั้งหมด / หุ้น / กองทุน / เศรษฐกิจ / ที่ติดตาม over the news
 * list. Until a source with a publish time and usage rights is connected the list is empty, and the
 * page says so instead of showing made-up items.
 */
export function NewsFeed({ items, fund, known }: { items: NewsItem[]; fund: string | null; known: KnownAssets }) {
  const [filter, setFilter] = useState<NewsFilter>(fund ? "following" : "all");
  const { items: watched } = useWatchlist();
  const following = new Set([...watched.map((w) => w.code), ...(fund ? [fund] : [])]);
  const shown = items.filter((n) => (filter === "all" ? true : filter === "following" ? n.subjects.some((s) => following.has(s)) : n.kind === filter));

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="ประเภทข่าว" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        {NEWS_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`min-h-[44px] shrink-0 rounded-full px-4 text-[14.5px] font-semibold ${filter === f.key ? "border border-ink bg-ink text-surface" : "border border-line bg-surface text-ink-body hover:border-ink/40"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filter === "following" && following.size > 0 && (
        <p className="m-0 text-[14px] text-ink-muted">ข่าวของ: {[...following].join(", ")}</p>
      )}

      {shown.length > 0 ? (
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
          {shown.map((n) => (
            <NewsCard key={n.id} n={n} known={known} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-2 rounded-card border border-dashed border-line bg-surface p-6">
          <b className="text-[17px] text-ink">{items.length === 0 ? "ยังไม่ได้เชื่อมแหล่งข่าว" : "ยังไม่มีข่าวในหมวดนี้"}</b>
          <p className="m-0 text-[14.5px] text-ink-body">
            {items.length === 0
              ? "FinLens จะแสดงข่าวเมื่อเชื่อมแหล่งข่าวที่ระบุแหล่งที่มา เวลาเผยแพร่ และสิทธิการใช้งานได้แล้ว ระหว่างนี้ไม่มีข่าวจำลองหรือข่าวที่เดาขึ้นค่ะ"
              : "ลองเลือกหมวดอื่น หรือติดตามกองเพิ่มจากหน้ากองทุน"}
          </p>
          {fund && (
            <Link href={`/funds/${encodeURIComponent(fund)}#sources`} className="self-start font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              ดูเอกสารต้นทางของ {fund} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
