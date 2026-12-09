import { BookOpen, CalendarClock, FileText, MessagesSquare } from "lucide-react";
import Link from "next/link";

import { roomHref } from "@/lib/community";
import { PENDING } from "@/lib/indicators";

/**
 * What a buyer gets besides the tool (brief V3 §7: what is sold is the time after the purchase):
 * the guide, lessons, a room to ask in, and workshops. Nothing here is confirmed yet, so each item
 * says where it stands; no dates, no promises.
 */
const ITEMS = [
  { icon: FileText, title: "คู่มือการใช้", text: "วิธีอ่านเครื่องมือ ตัวอย่าง และข้อจำกัด", status: PENDING, href: null },
  { icon: BookOpen, title: "บทเรียนทีละขั้น", text: "เรียนต่อใน FinLens Academy ตั้งแต่พื้นฐานการอ่านกราฟ", status: "รอจัดทำ", href: "/academy" },
  { icon: MessagesSquare, title: "ถามตอบใน Indicator Lab", text: "ห้อง LINE OpenChat สำหรับเรียนรู้วิธีใช้ร่วมกับสมาชิก", status: "เข้าร่วมฟรี · รอเปิด", href: roomHref("indicator-lab") },
  { icon: CalendarClock, title: "Workshop", text: "สาธิตวิธีใช้และข้อจำกัดกับผู้ดูแล ถามได้สด", status: "รอประกาศรอบถัดไป", href: "/live" },
] as const;

export function AfterPurchase() {
  return (
    <section aria-labelledby="after-title" className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <h2 id="after-title" className="m-0 text-[20px] font-bold">
          ซื้อแล้วได้อะไรนอกจากเครื่องมือ
        </h2>
        <p className="m-0 text-[14.5px] text-ink-muted">เครื่องมือใช้ได้ดีเมื่อเข้าใจวิธีใช้และข้อจำกัด จึงมีการช่วยเหลือหลังการซื้อมาด้วย</p>
      </div>
      <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
        {ITEMS.map(({ icon: Icon, title, text, status, href }) => {
          const body = (
            <>
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-line-subtle text-gold">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <b className="text-[15.5px] text-ink">{title}</b>
                <span className="text-[14px] text-ink-body">{text}</span>
                <span className="text-[12.5px] font-semibold text-ink-muted">{status}</span>
              </span>
            </>
          );
          return (
            <li key={title}>
              {href ? (
                <Link href={href} className="flex h-full gap-3 rounded-2xl border border-line p-4 no-underline transition hover:border-ink/30">
                  {body}
                </Link>
              ) : (
                <div className="flex h-full gap-3 rounded-2xl border border-line p-4">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="m-0 text-[13px] text-ink-muted">
        สิทธิหลังการซื้อทั้งหมดเป็นข้อเสนอ {PENDING} ห้องเฉพาะลูกค้า Trinity เป็นสิทธิประโยชน์เพิ่มเติมเมื่อ Trinity อนุมัติเท่านั้น
      </p>
    </section>
  );
}
