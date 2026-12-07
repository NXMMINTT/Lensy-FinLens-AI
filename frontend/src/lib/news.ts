/**
 * News Intelligence (brief 08). No news source is connected yet, so the site never shows or makes up
 * news: the news page and tab say so, and a news question to Lensy (web or LINE) gets this fixed
 * answer instead of going to the model, which has no news to answer from. Browser-safe.
 */
export const NEWS_FILTERS = [
  { key: "all", label: "ทั้งหมด" },
  { key: "stock", label: "หุ้น" },
  { key: "fund", label: "กองทุน" },
  { key: "economy", label: "เศรษฐกิจ" },
  { key: "following", label: "ที่ติดตาม" },
] as const;
export type NewsFilter = (typeof NEWS_FILTERS)[number]["key"];

/** What a news item must carry before it may be shown (the brief's rule for real news). */
export type NewsItem = {
  id: string;
  kind: Exclude<NewsFilter, "all" | "following">;
  /** fund codes or stock symbols the item is about */
  subjects: string[];
  title: string;
  /** "สิ่งที่ต้องรู้": what to check, in plain Thai */
  whatToKnow: string;
  sourceName: string;
  sourceUrl: string;
  /** ISO date-time the source published it */
  publishedAt: string;
  /** the licence or permission that lets FinLens show it */
  license: string;
};

/** No source is connected: an empty list, never sample items. */
export const NEWS: NewsItem[] = [];

/** One news item by id (the News Detail page); undefined while no source is connected. */
export function newsById(id: string, items: NewsItem[] = NEWS): NewsItem | undefined {
  return items.find((n) => n.id === id);
}

export const newsHref = (id: string) => `/news/${encodeURIComponent(id)}`;

export const NEWS_NOT_CONNECTED =
  "ตอนนี้ FinLens ยังไม่ได้เชื่อมแหล่งข่าวค่ะ น้อง Lensy จึงยังตอบเรื่องข่าวล่าสุดไม่ได้ และจะไม่เดาข่าวให้ ระหว่างนี้ตรวจ Factsheet ฉบับล่าสุดจากเว็บไซต์ของ บลจ. ได้ที่หน้ากองทุน แท็บ \"ที่มา\" ค่ะ";

/** A question about news or recent changes ("ข่าวล่าสุด", "มีอะไรเปลี่ยนไป", "news"). */
export function isNewsQuestion(q: string): boolean {
  return /ข่าว|\bnews\b|มีอะไรเปลี่ยน(แปลง)?ไป|อัปเดตล่าสุด|อัพเดทล่าสุด/i.test(q);
}
