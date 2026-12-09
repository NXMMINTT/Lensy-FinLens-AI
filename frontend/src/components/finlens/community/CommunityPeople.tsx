/** Three people joined by dashed lines (brief V3 §4: the hub's picture), in gold and cloud white. Decorative. */
export function CommunityPeople({ size = 150 }: { size?: number }) {
  const person = (x: number, y: number, fill: string) => (
    <g>
      <circle cx={x} cy={y} r="13" className={fill} />
      <path d={`M${x - 21} ${y + 40} a21 21 0 0 1 42 0 z`} className={fill} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <g fill="none" strokeWidth="3" className="stroke-gold/70" strokeDasharray="6 6" strokeLinecap="round">
        <path d="M80 44 L38 102" />
        <path d="M80 44 L122 102" />
        <path d="M44 122 L116 122" />
      </g>
      {person(80, 32, "fill-gold")}
      {person(36, 98, "fill-cloud/90")}
      {person(124, 98, "fill-cloud/60")}
    </svg>
  );
}
