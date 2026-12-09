/**
 * A made-up price line and volume bars that only set the layout of the indicator pages. It is drawn
 * from fixed numbers, not market data, and is not the output of any Trinity indicator: the caption
 * says so wherever it appears.
 */
const PATH = [42, 45, 44, 48, 47, 51, 49, 46, 50, 53, 52, 56, 55, 58, 54, 57, 60, 59, 62, 61, 64, 60, 63, 66];

export function LayoutChart({ className = "" }: { className?: string }) {
  const w = 480;
  const h = 200;
  const max = Math.max(...PATH) + 4;
  const min = Math.min(...PATH) - 4;
  const x = (i: number) => (i / (PATH.length - 1)) * (w - 20) + 10;
  const y = (v: number) => 140 - ((v - min) / (max - min)) * 120;
  const line = PATH.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <figure className={`m-0 flex flex-col gap-2 ${className}`}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="ภาพจำลองเพื่อกำหนด Layout ไม่ใช่ข้อมูลตลาด" className="w-full rounded-card bg-navy">
        {[30, 70, 110].map((g) => (
          <line key={g} x1="10" x2={w - 10} y1={g} y2={g} className="stroke-cloud/10" />
        ))}
        <path d={`${line} L${x(PATH.length - 1)},145 L${x(0)},145 Z`} className="fill-gold/10" />
        <path d={line} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-gold" />
        {PATH.map((v, i) => (
          <rect key={i} x={x(i) - 6} y={190 - ((v * 7) % 30) - 8} width="12" height={((v * 7) % 30) + 8} rx="2" className={i % 3 === 0 ? "fill-gold/75" : "fill-cloud/20"} />
        ))}
      </svg>
      <figcaption className="text-[12.5px] text-ink-muted">ภาพจำลองเพื่อกำหนด Layout เท่านั้น ไม่ใช่ข้อมูลตลาด และไม่ใช่ผลของ Trinity Indicator</figcaption>
    </figure>
  );
}
