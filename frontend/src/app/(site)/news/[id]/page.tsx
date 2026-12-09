import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { AppShell } from "@/components/finlens/app/AppShell";
import { StatusBadge } from "@/components/finlens/app/StatusBadge";
import { SubjectLinks } from "@/components/finlens/news/NewsFeed";
import { getVerifiedFunds } from "@/lib/funds";
import { newsById } from "@/lib/news";
import { stockProfiles } from "@/lib/stocks";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = newsById(decodeURIComponent((await params).id));
  return { title: n ? `${n.title} | FinLens News` : "ไม่พบข่าวนี้ | FinLens AI" };
}

/**
 * News Detail (brief V2 sitemap 02, prototype): one item with what to know, its source, publish time
 * and licence, a link to the original, and Lensy to explain it. No news source is connected, so every
 * id is a 404 with "ไม่พบข่าวนี้" (not-found.tsx) until one is: never a made-up item.
 */
export default async function NewsDetailPage({ params }: Props) {
  const n = newsById(decodeURIComponent((await params).id));
  // no such item (and none at all until a source is connected): a real 404, with the message in not-found.tsx
  if (!n) notFound();

  return (
    <AppShell>
      <nav aria-label="ตำแหน่งของหน้า" className="text-[14px] text-ink-muted">
        <Link href="/news" className="text-ink-muted">
          FinLens News
        </Link>{" "}
        / รายละเอียดข่าว
      </nav>
      <article className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5 md:p-7">
        <StatusBadge className="self-start" />
        <h1 className="m-0 text-[26px] font-bold leading-snug md:text-[32px]">
          {n.title}
        </h1>
        <span className="text-[13.5px] text-ink-muted">
          {n.sourceName} · เผยแพร่{" "}
          {new Date(n.publishedAt).toLocaleString("th-TH", {
            dateStyle: "medium",
            timeStyle: "short",
          })}{" "}
          · {n.license}
        </span>
        <SubjectLinks
          n={n}
          known={{
            funds: getVerifiedFunds().map((x) => x.code),
            stocks: stockProfiles().map((x) => x.symbol),
          }}
        />
        <section
          aria-labelledby="know"
          className="rounded-card border-l-2 border-gold/70 bg-ink/[0.03] p-4"
        >
          <h2 id="know" className="m-0 text-[17px] font-bold">
            สิ่งที่ต้องรู้
          </h2>
          <p className="m-0 mt-1 text-ink-body">{n.whatToKnow}</p>
        </section>
        <span className="flex flex-wrap gap-2">
          <a
            href={n.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full bg-brand px-5 font-bold text-white no-underline hover:bg-brand-dark"
          >
            อ่านข่าวต้นทาง ↗
          </a>
          <Link
            href={`/chat?q=${encodeURIComponent(`ช่วยอธิบายข่าวนี้: ${n.title}`)}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 font-semibold text-ink no-underline transition duration-base hover:border-ink/40"
          >
            ให้ Lensy อธิบายข่าวนี้
          </Link>
        </span>
      </article>
      <CommunityEntry roomId="market-room" title="แลกเปลี่ยนความคิดเห็นเกี่ยวกับข่าว" text="คุยเรื่องข่าวกับสมาชิกใน Market Room ด้วยข้อมูลที่บอกที่มาและวันที่" />
    </AppShell>
  );
}
