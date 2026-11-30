// A round brilliant diamond seen from above (table, star and kite facets), drawn as SVG.
// Pure and deterministic, so the server and the browser draw the same thing; `id` keeps gradients unique.
const SHADE = [0.14, 0.32, 0.08, 0.26, 0.18, 0.36, 0.1, 0.22];
const f1 = (n: number) => n.toFixed(1);

export const Diamond = ({ cx, cy, r, id }: { cx: number; cy: number; r: number; id: string }) => {
  const P = (a: number, rr: number) => `${f1(cx + Math.cos(a) * rr)},${f1(cy + Math.sin(a) * rr)}`;
  const t = 0.56;
  const s = 0.82;
  const facets = SHADE.map((shade, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 8;
    const a2 = ((i + 1) / 8) * Math.PI * 2 - Math.PI / 8;
    const am = (a + a2) / 2;
    return (
      <g key={i} stroke="#7fa3bd" strokeOpacity={0.5} strokeWidth={r / 160}>
        <polygon points={`${P(a, r * t)} ${P(am, r * s)} ${P(a2, r * t)}`} fill="#5f8aa8" fillOpacity={shade} stroke="#fff" />
        <polygon points={`${P(a, r * t)} ${P(am, r * s)} ${P(a, r)}`} fill="#fff" fillOpacity={0.2 + shade} />
        <polygon points={`${P(am, r * s)} ${P(a2, r)} ${P(a2, r * t)}`} fill="#3e6a88" fillOpacity={shade} />
        <polygon points={`${P(am, r * s)} ${P(a, r)} ${P(am, r)} ${P(a2, r)}`} fill="#fff" fillOpacity={0.12 + shade / 2} strokeOpacity={0.35} />
      </g>
    );
  });
  const table = Array.from({ length: 8 }, (_, i) => P((i / 8) * Math.PI * 2 - Math.PI / 8, r * t)).join(' ');
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-g`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#eef7ff" />
          <stop offset="1" stopColor="#9fbfd6" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-g)`} stroke="#5f7f96" strokeWidth={r / 60} />
      {facets}
      <polygon points={table} fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={r / 120} />
    </g>
  );
};

/** Little four-point sparkles; the CSS class `dia-glint` animates them (off with reduced motion). */
export const Glints = ({ cx, cy, r, n = 2 }: { cx: number; cy: number; r: number; n?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const a = i * 2.1 + 0.6;
      const rr = r * (0.3 + (i % 2) * 0.35);
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      const k = r / 9;
      const d = `M${f1(x)} ${f1(y - k)} L${f1(x + k * 0.25)} ${f1(y - k * 0.25)} L${f1(x + k)} ${f1(y)} L${f1(x + k * 0.25)} ${f1(y + k * 0.25)} L${f1(x)} ${f1(y + k)} L${f1(x - k * 0.25)} ${f1(y + k * 0.25)} L${f1(x - k)} ${f1(y)} L${f1(x - k * 0.25)} ${f1(y - k * 0.25)} Z`;
      return <path key={i} className="dia-glint" style={{ animationDelay: `${i * 0.9}s` }} d={d} fill="#fff" />;
    })}
  </g>
);
