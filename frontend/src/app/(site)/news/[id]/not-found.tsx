import Link from "next/link";

import { AppShell } from "@/components/finlens/app/AppShell";
import { EmptyState } from "@/components/finlens/app/States";

/** A news id that does not exist (every id, until a news source is connected): status 404. */
export default function NewsNotFound() {
  return (
    <AppShell>
      <nav aria-label="ตำแหน่งของหน้า" className="text-[14px] text-ink-muted">
        <Link href="/news" className="text-ink-muted">
          FinLens News
        </Link>{" "}
        / รายละเอียดข่าว
      </nav>
      <EmptyState
        title="ไม่พบข่าวนี้"
        text="ตอนนี้ FinLens ยังไม่ได้เชื่อมแหล่งข่าว จึงยังไม่มีข่าวให้เปิดอ่าน และจะไม่แสดงข่าวจำลองหรือข่าวที่เดาขึ้น"
        pose="magnifier"
        action={{ href: "/news", label: "กลับไปหน้าข่าว" }}
      />
    </AppShell>
  );
}
