import { StatusBadge } from "./StatusBadge";

/**
 * Same header on every dashboard page, so each menu tile clearly lands on its own page:
 * a label, the title, one line of what the page does, and optional art on the right.
 * The Working Feature / Prototype / Roadmap chip comes from lib/sitemap.ts for the current path.
 * On a phone: smaller title with its highlighted end on a line of its own, the full description.
 */
export function PageHeader({
  label,
  title,
  mark,
  text,
  badge,
  art,
}: {
  label: string;
  title: string;
  /** highlighted end of the title */
  mark?: string;
  text: string;
  badge?: React.ReactNode;
  /** a picture in Lensy's place, for a page whose brief asks for its own (shown from sm up, like Lensy) */
  art?: React.ReactNode;
}) {
  return (
    <header className="force-light flex items-center justify-between gap-6 rounded-card border border-gold/20 bg-gradient-to-br from-navy to-obsidian px-5 py-5 text-white sm:rounded-card sm:px-6 sm:py-7 md:px-10 md:py-8">
      <div className="flex min-w-0 max-w-[760px] flex-col gap-1.5 sm:gap-2.5">
        <span className="flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-gold sm:text-[14px]">
          {label}
          {badge}
          <StatusBadge />
        </span>
        <h1 className="m-0 text-[28px] font-bold leading-snug text-white md:text-[32px]">
          {title} {mark && <span className="block whitespace-nowrap sm:inline">{mark}</span>}
        </h1>
        <p className="m-0 max-w-[720px] text-[14px] leading-relaxed text-white/90 sm:text-[16px]">{text}</p>
      </div>
      {art && <span className="hidden shrink-0 sm:block">{art}</span>}
    </header>
  );
}

