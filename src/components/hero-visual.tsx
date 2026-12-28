/**
 * Abstract hero illustration: a geometric lotus whose petals break into
 * digital pixels toward the upper right, echoing the Lotus logo.
 * Pure SVG and CSS animation, no client JavaScript.
 */

const petals = [-66, -44, -22, 0, 22, 44, 66];

// [x, y, size, colour, delay]
const pixels: [number, number, number, string, number][] = [
  [372, 170, 16, "var(--color-purple)", 0],
  [398, 142, 12, "var(--color-cyan)", 0.6],
  [352, 132, 10, "var(--color-blue)", 1.2],
  [424, 172, 9, "var(--color-purple)", 1.8],
  [420, 112, 12, "var(--color-purple)", 0.3],
  [388, 98, 8, "var(--color-cyan)", 2.2],
  [452, 138, 8, "var(--color-blue)", 0.9],
  [448, 84, 10, "var(--color-cyan)", 1.5],
  [414, 64, 7, "var(--color-purple)", 2.6],
  [478, 106, 6, "var(--color-purple)", 0.2],
  [476, 58, 8, "var(--color-blue)", 1.1],
  [442, 40, 5, "var(--color-cyan)", 3],
  [502, 80, 5, "var(--color-cyan)", 1.9],
  [500, 34, 6, "var(--color-purple)", 0.7],
  [468, 20, 4, "var(--color-blue)", 2.4],
];

const nodes: [number, number, string][] = [
  [86, 232, "Software"],
  [116, 96, "AI"],
  [470, 300, "Cloud"],
  [440, 452, "Growth"],
];

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 540 540"
      className="h-auto w-full"
      role="img"
      aria-label="Abstract lotus flower formed from geometric petals that dissolve into digital pixels"
    >
      <defs>
        <linearGradient id="hv-stroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-blue)" />
          <stop offset="0.5" stopColor="var(--color-cyan)" />
          <stop offset="1" stopColor="var(--color-purple)" />
        </linearGradient>
        <linearGradient id="hv-fill" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--color-blue)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--color-purple)" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="hv-glow" cx="0.5" cy="0.62" r="0.5">
          <stop offset="0" stopColor="var(--color-blue)" stopOpacity="0.45" />
          <stop offset="0.6" stopColor="var(--color-purple)" stopOpacity="0.12" />
          <stop offset="1" stopColor="var(--color-purple)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="540" height="540" fill="url(#hv-glow)" />

      {/* Orbits */}
      <g fill="none" stroke="#fff" strokeOpacity="0.1">
        <circle cx="270" cy="300" r="150" />
        <circle cx="270" cy="300" r="205" strokeDasharray="2 8" />
        <circle cx="270" cy="300" r="255" strokeOpacity="0.06" />
      </g>
      <g className="animate-orbit" style={{ transformOrigin: "270px 300px" }}>
        <circle cx="270" cy="95" r="4" fill="var(--color-cyan)" />
        <circle cx="475" cy="300" r="3" fill="var(--color-purple)" />
        <circle cx="120" cy="300" r="3" fill="var(--color-blue)" />
      </g>

      {/* Connected capability nodes */}
      <g stroke="#fff" strokeOpacity="0.14" fill="none">
        {nodes.map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2="270" y2="330" />
        ))}
      </g>
      {nodes.map(([x, y, label]) => (
        <g key={label}>
          <rect x={x - 5} y={y - 5} width="10" height="10" fill="var(--color-deep)" stroke="url(#hv-stroke)" strokeWidth="1.5" />
          <text
            x={x + (x < 270 ? -12 : 12)}
            y={y + 4}
            textAnchor={x < 270 ? "end" : "start"}
            fill="#fff"
            fillOpacity="0.6"
            fontSize="11"
            fontWeight="600"
            letterSpacing="1.5"
            style={{ textTransform: "uppercase" }}
          >
            {label}
          </text>
        </g>
      ))}

      {/* Lotus */}
      <g className="animate-drift">
        {petals.map((r) => (
          <path
            key={r}
            d="M270 440 C 322 372, 322 260, 270 176 C 218 260, 218 372, 270 440 Z"
            fill="url(#hv-fill)"
            stroke="url(#hv-stroke)"
            strokeWidth="1.5"
            transform={`rotate(${r} 270 440)`}
            opacity={1 - Math.abs(r) / 130}
          />
        ))}
        <path d="M150 452 H 390" stroke="url(#hv-stroke)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M190 468 H 350" stroke="url(#hv-stroke)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M225 484 H 315" stroke="url(#hv-stroke)" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
      </g>

      {/* Digital pixels */}
      {pixels.map(([x, y, s, c, d]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={s}
          height={s}
          fill={c}
          className="animate-pixel"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
    </svg>
  );
}
