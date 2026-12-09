/**
 * The home page's one heading style: a small gold label between hairlines (the section's name from the
 * menu, decorative), the title, and one quiet line under it.
 */
export function SectionHead({
  label,
  id,
  title,
  sub,
  align = "center",
}: {
  label?: string;
  id: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-3 ${center ? "items-center text-center" : "items-start text-left"}`}>
      {label && (
        <span aria-hidden="true" className="inline-flex items-center gap-3 text-[14px] font-semibold text-gold">
          {center && <span className="h-px w-8 bg-gold/60" />}
          {label}
          <span className="h-px w-8 bg-gold/60" />
        </span>
      )}
      <h2 id={id} className="m-0 text-[28px] font-bold leading-[1.25] md:text-[32px]">
        {title}
      </h2>
      {sub && <p className="m-0 max-w-[560px] text-[16px] text-ink-muted">{sub}</p>}
    </div>
  );
}
