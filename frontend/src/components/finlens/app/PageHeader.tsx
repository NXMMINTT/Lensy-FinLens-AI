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
    // the page's banner (theme v5 keeps its glow for banners): dark in both modes, faint lens rings on the right
    <header className="theme-dark hero-glow relative isolate flex items-center justify-between gap-6 overflow-hidden rounded-card border border-gold/20 px-5 py-6 text-ink sm:px-7 sm:py-8 md:px-10 md:py-10">
      {!art && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-cloud/10 max-sm:hidden" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-6 top-1/2 -z-10 h-[200px] w-[200px] -translate-y-1/2 rounded-full border border-cloud/[0.07] max-sm:hidden" />
        </>
      )}
      <div className="flex min-w-0 max-w-[760px] flex-col gap-2 sm:gap-3">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-semibold tracking-[0.08em] text-gold sm:text-[14px]">
          <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          {label}
          {badge}
          <StatusBadge />
        </span>
        {/* two tones, like the home hero: the subject in white, its promise in grey */}
        <h1 className="m-0 text-[28px] font-bold leading-snug md:text-[32px]">
          {title} {mark && <span className="block whitespace-nowrap text-ink-muted sm:inline">{mark}</span>}
        </h1>
        <p className="m-0 max-w-[680px] text-[14px] leading-relaxed text-ink-muted [text-wrap:pretty] sm:text-[16px]">{text}</p>
      </div>
      {art && <span className="hidden shrink-0 sm:block">{art}</span>}
    </header>
  );
}

