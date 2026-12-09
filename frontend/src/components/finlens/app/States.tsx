import Link from "next/link";

import { CircleAlert, SearchX } from "lucide-react";

/**
 * The three page states the brief asks for, in one look across the site (brief V2 checklist 13):
 * loading (data on its way), empty (nothing to show yet, and why) and error (something broke, try
 * again). Each says what happened in plain Thai and where to go next.
 */
/** Thin line icon in a hairline circle (the site's icon style, in place of the old mascot). */
function StateIcon({ icon: Icon, className = "" }: { icon: typeof SearchX; className?: string }) {
  return (
    <span aria-hidden="true" className={`mb-1 flex h-14 w-14 items-center justify-center rounded-full border ${className}`}>
      <Icon size={24} strokeWidth={1.5} />
    </span>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: { href: string; label: string } }) {
  return (
    <div role="status" className="flex flex-col items-center gap-2 rounded-card border border-dashed border-line bg-surface px-5 py-8 text-center">
      <StateIcon icon={SearchX} className="border-line text-ink-muted" />
      <b className="text-[17px] text-ink">{title}</b>
      {text && <p className="m-0 max-w-[520px] text-[14.5px] text-ink-muted">{text}</p>}
      {action && (
        <Link href={action.href} className="mt-1 inline-flex min-h-[44px] items-center rounded-full border border-line px-5 font-semibold text-ink no-underline transition duration-base hover:border-ink/40">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function LoadingState({ text = "กำลังโหลดข้อมูล" }: { text?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-4">
      <span className="flex items-center gap-2 text-[15px] font-semibold text-ink-muted">
        <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border border-line border-t-transparent" />
        {text}
      </span>
      <div aria-hidden="true" className="h-[150px] animate-pulse rounded-card bg-line-subtle" />
      <div aria-hidden="true" className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[88px] animate-pulse rounded-card bg-line-subtle" />
        ))}
      </div>
      <div aria-hidden="true" className="h-[220px] animate-pulse rounded-card bg-line-subtle" />
    </div>
  );
}

export function ErrorState({ onRetry, detail }: { onRetry?: () => void; detail?: string }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-2 rounded-card border border-danger-line bg-danger-soft px-5 py-8 text-center">
      <StateIcon icon={CircleAlert} className="border-danger-line text-danger-ink" />
      <b className="text-[17px] text-danger-ink">โหลดหน้านี้ไม่สำเร็จ</b>
      <p className="m-0 max-w-[520px] text-[14.5px] text-ink-body">ระบบขัดข้องชั่วคราว ข้อมูลของคุณไม่ได้หายไปไหน ลองโหลดใหม่อีกครั้ง หรือกลับไปหน้าเมนู</p>
      {detail && <code className="text-[12px] text-ink-muted">รหัสอ้างอิง: {detail}</code>}
      <div className="mt-1 flex flex-wrap justify-center gap-2">
        {onRetry && (
          <button type="button" onClick={onRetry} className="inline-flex min-h-[44px] items-center rounded-full bg-brand px-5 font-bold text-white hover:bg-brand-dark">
            ลองอีกครั้ง
          </button>
        )}
        <Link href="/menu" className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-5 font-bold text-ink-body no-underline hover:border-ink/40">
          ไปหน้าเมนู
        </Link>
      </div>
    </div>
  );
}
