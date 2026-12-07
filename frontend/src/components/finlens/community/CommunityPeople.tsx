/** Three people joined by dashed lines, in greens (brief V3 §4: the hub's picture). Decorative. */
export function CommunityPeople({ size = 150 }: { size?: number }) {
  const person = (x: number, y: number, fill: string) => (
    <g>
      <circle cx={x} cy={y} r="13" fill={fill} />
      <path d={`M${x - 21} ${y + 40} a21 21 0 0 1 42 0 z`} fill={fill} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <g fill="none" stroke="#BDF08A" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round">
        <path d="M80 44 L38 102" />
        <path d="M80 44 L122 102" />
        <path d="M44 122 L116 122" />
      </g>
      {person(80, 32, "#8FE3B0")}
      {person(36, 98, "#4CC38A")}
      {person(124, 98, "#BDF08A")}
    </svg>
  );
}
