import { ArrowRight } from "lucide-react";

/** Set NEXT_PUBLIC_LINE_ADD_FRIEND_URL to the OA's https://line.me/R/ti/p/@… link. */
export const LINE_ADD_FRIEND_URL = process.env.NEXT_PUBLIC_LINE_ADD_FRIEND_URL ?? "#";

/**
 * Main red button (theme v5), a pill like the header's: a small white LINE glyph, the label, and the
 * arrow in a white circle that slides on hover. The page keeps one button colour.
 */
export function LineAddFriendButton({ label = "เพิ่มเพื่อน", className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={LINE_ADD_FRIEND_URL}
      className={`group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-brand py-1.5 pl-5 pr-1.5 text-[15px] font-semibold tracking-[0.01em] text-white no-underline shadow-[0_12px_28px_-12px_rgb(var(--shadow)/0.7)] transition duration-base hover:bg-brand-dark ${className}`}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 opacity-90">
        <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8.1-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8z" />
      </svg>
      {label}
      <span
        aria-hidden="true"
        className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand transition-transform duration-base group-hover:translate-x-0.5"
      >
        <ArrowRight size={18} strokeWidth={2.25} />
      </span>
    </a>
  );
}
