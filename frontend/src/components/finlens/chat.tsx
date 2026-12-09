/* LINE chat pieces drawn inside the landing page phone mockups (illustrations, aria-hidden by Phone). */
import type { DocSource } from "@/lib/schema";
import { sourceRef } from "@/lib/sources";

import { FinLensMark } from "./Logo";
import { SampleBadge } from "./SampleBadge";

export function LensyChatHeader() {
  return (
    <div className="flex items-center gap-2 border-b border-cloud/10 px-3.5 pb-2.5 pt-9 text-sm font-bold">
      <FinLensMark size={24} /> Lensy | FinLens AI
    </div>
  );
}

/** Messages area; newest at the bottom like LINE. */
export function ChatBody({ children }: { children: React.ReactNode }) {
  // older messages fade out under the header instead of being cut off
  return <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-2.5 [mask-image:linear-gradient(to_bottom,transparent,#000_40px)]">{children}</div>;
}

export function UserMsg({ children }: { children: React.ReactNode }) {
  return <span className="max-w-[85%] shrink-0 self-end rounded-[14px] rounded-br-sm bg-chat px-3 py-1.5 text-chat-fg">{children}</span>;
}

export function BotMsg({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex max-w-[92%] shrink-0 items-end gap-1.5 self-start">
      <FinLensMark size={22} />
      <span className="rounded-[14px] rounded-bl-sm border border-cloud/10 bg-cloud/[0.05] px-2.5 py-1.5">{children}</span>
    </div>
  );
}

/** Answer card (what the LINE Flex Message will look like): title, body, sample label when the data is made up, disclaimer. */
export function AnswerCard({ title, sample = false, children }: { title: string; sample?: boolean; children: React.ReactNode }) {
  return (
    // dark glass card; the brand red is only a thin line along the top
    <div className="flex shrink-0 flex-col overflow-hidden rounded-2xl border border-cloud/10 bg-surface shadow-[0_8px_24px_rgb(var(--shadow)/.4)]">
      <span aria-hidden="true" className="h-[3px] bg-brand" />
      <div className="flex items-center justify-between gap-2 px-3 pt-2.5">
        <b className="text-[12.5px] text-ink">{title}</b>
      </div>
      <div className="flex flex-col gap-1.5 px-3 py-2.5">
        {sample && <SampleBadge className="self-start" />}
        {children}
      </div>
    </div>
  );
}

/** "หน้า 2 · Factsheet" source tag next to a number, or just the source when it gives no page. */
export function PageRef({ page, source }: { page: number | null; source: DocSource }) {
  return <span className="whitespace-nowrap text-[10px] text-ink-muted">{sourceRef(page, source)}</span>;
}
