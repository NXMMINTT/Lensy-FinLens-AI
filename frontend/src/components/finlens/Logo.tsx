/** The FinLens mark: a lens over a rising line, on a navy tile with a gold edge. */
export function FinLensMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10" strokeWidth="1.5" className="fill-navy stroke-gold/70" />
      <circle cx="17.5" cy="17.5" r="9" fill="none" strokeWidth="2.75" className="stroke-cloud" />
      <path d="M12.6 20.6l3.1-3.1 2.6 2 4.1-4.7" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-gold" />
      <path d="M24.4 24.4l6.4 6.4" strokeWidth="4" strokeLinecap="round" className="stroke-scarlet" />
    </svg>
  );
}

/** Text-only logo for the header bar: the name in spaced capitals, "AI" in Trinity Red. */
export function FinLensWordmark() {
  return (
    <span className="whitespace-nowrap font-logo text-[18px] font-bold uppercase leading-none tracking-[0.24em] text-ink">
      FinLens<span className="ml-[0.2em] text-scarlet">AI</span>
    </span>
  );
}

/** FinLens AI logo: the mark + the name in Montserrat, "AI" in Trinity Red. */
export function FinLensLogo({ height = 36 }: { height?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <FinLensMark size={height} />
      <span className="whitespace-nowrap font-logo font-extrabold leading-none tracking-[-0.02em] text-ink" style={{ fontSize: Math.round(height * 0.6) }}>
        FinLens<span className="ml-[0.18em] text-scarlet">AI</span>
      </span>
    </span>
  );
}
