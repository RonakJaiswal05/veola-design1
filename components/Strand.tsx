import { buildStrand, CORE_GREY, smooth, type StrandOptions } from "@/lib/strand";

type Variant = "hero" | "ring" | "compact" | "loose";

const TEAL = "#14A8A6";
const DEEP = "#0B6E6C";

/** Magnified panels are drawn at half scale, so their strokes are thickened to match. */
const strokeScale: Record<Variant, number> = { hero: 1, ring: 1.6, compact: 1.6, loose: 1 };

const presets: Record<Variant, StrandOptions> = {
  // One strand across the full width: hairy grey ring yarn → clean Veola teal.
  hero: {
    width: 1440,
    height: 260,
    seed: 1975,
    coreHalf: 10,
    fibres: 770,
    maxLen: 116,
    stops: [
      { offset: 0, color: CORE_GREY },
      { offset: 0.44, color: CORE_GREY },
      { offset: 0.56, color: TEAL },
      { offset: 1, color: DEEP },
    ],
    fuzz: (t) => Math.max(0, 1 - t / 0.53),
    reach: (t) => lerp(1, 0.42, Math.min(1, t / 0.5)),
  },
  // Magnified panels for the comparison on /why-veola
  ring: {
    width: 720,
    height: 480,
    seed: 2008,
    coreHalf: 24,
    fibres: 520,
    maxLen: 190,
    stops: [
      { offset: 0, color: CORE_GREY },
      { offset: 1, color: CORE_GREY },
    ],
    fuzz: () => 1,
    twistStep: 20,
  },
  compact: {
    width: 720,
    height: 480,
    seed: 2016,
    coreHalf: 22,
    fibres: 60,
    maxLen: 16,
    strokeW: [0.5, 0.5],
    opacity: [0.4, 0.4],
    stops: [
      { offset: 0, color: TEAL },
      { offset: 1, color: TEAL },
    ],
    fuzz: () => 1,
    twistStep: 18,
  },
  // 404: a strand that has come loose at the end
  loose: {
    width: 1440,
    height: 220,
    seed: 404,
    coreHalf: 8,
    fibres: 520,
    maxLen: 104,
    stops: [
      { offset: 0, color: DEEP },
      { offset: 0.3, color: TEAL },
      { offset: 0.46, color: CORE_GREY },
      { offset: 1, color: CORE_GREY },
    ],
    fuzz: (t) => 0.02 + 0.98 * smooth(0.34, 0.6, t) * (1 - smooth(0.74, 0.84, t)),
    reach: (t) => 0.4 + 0.6 * smooth(0.34, 0.6, t),
  },
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function Strand({
  variant = "hero",
  settle = false,
  className,
  coreEnd,
}: {
  variant?: Variant;
  /** play the one-time "fuzz settles" moment */
  settle?: boolean;
  className?: string;
  /** cut the core at this fraction of the width (for the loose strand) */
  coreEnd?: number;
}) {
  const o = presets[variant];
  const data = buildStrand(o);
  const gradId = `strand-grad-${variant}`;
  const clipId = `strand-clip-${variant}`;
  const s = strokeScale[variant];
  return (
    <svg
      viewBox={`0 0 ${o.width} ${o.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={`${settle ? "strand--settle" : ""} ${className ?? ""}`.trim()}
    >
      <defs>
        <linearGradient id={gradId} x1="0" x2="1">
          {o.stops.map((st) => (
            <stop key={st.offset} offset={st.offset} stopColor={st.color} />
          ))}
        </linearGradient>
        {coreEnd ? (
          <clipPath id={clipId}>
            <rect x="-20" y="0" width={o.width * coreEnd + 20} height={o.height} />
          </clipPath>
        ) : null}
      </defs>
      {data.fibreLayers.map((layer, li) => (
        <g
          key={li}
          className={`strand__fibres strand__fibres--${li + 1}`}
          style={{ transformOrigin: `${o.width / 2}px ${data.cy}px` }}
          fill="none"
          strokeLinecap="round"
        >
          {layer.map((p, i) => (
            <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.w * s} strokeOpacity={p.o} />
          ))}
        </g>
      ))}
      <g clipPath={coreEnd ? `url(#${clipId})` : undefined}>
        <rect
          x={data.core.x}
          y={data.core.y}
          width={data.core.w}
          height={data.core.h}
          rx={data.core.rx}
          fill={`url(#${gradId})`}
        />
        <path d={data.twist} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth={1.4 * s} />
      </g>
    </svg>
  );
}
