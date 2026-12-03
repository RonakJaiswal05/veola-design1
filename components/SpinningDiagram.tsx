/**
 * Schematic of the spinning triangle, ring vs compact.
 * Restates the approved copy only: in ring spinning edge fibres escape the twist;
 * compact spinning condenses the fibres before they are twisted.
 */

const SLATE = "#5C6670";
const INK = "#1F2A44";
const TEAL = "#14A8A6";
const DEEP = "#0B6E6C";
const WARM = "#DDDAD3";

function Label({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  return (
    <text x={x} y={y} fontSize="16" fill={INK} fontFamily="var(--font-text)">
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 20}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={SLATE} strokeWidth="1" strokeDasharray="3 3" />;
}

export function RingDiagram() {
  const fibres = Array.from({ length: 9 }, (_, i) => 112 + i * 9.5);
  return (
    <svg viewBox="0 0 420 400" role="img" aria-labelledby="ring-d-title">
      <title id="ring-d-title">
        Ring spinning: the fibre ribbon leaves the front roller wide and is twisted in a large
        triangle; edge fibres escape the twist and stick out of the yarn.
      </title>
      <rect x="24" y="40" width="200" height="40" rx="2" fill={WARM} />
      {/* spinning triangle */}
      <path d="M108 80H192L150 236Z" fill={SLATE} fillOpacity="0.14" />
      {fibres.map((x, i) => (
        <path key={i} d={`M${x} 80L150 236`} stroke={SLATE} strokeWidth="1.2" strokeOpacity="0.7" />
      ))}
      {/* escaping edge fibres */}
      <path d="M106 82Q94 150 78 214" stroke={SLATE} strokeWidth="1.2" fill="none" />
      <path d="M194 82Q208 150 226 206" stroke={SLATE} strokeWidth="1.2" fill="none" />
      <path d="M110 84Q104 140 96 172" stroke={SLATE} strokeWidth="1.2" fill="none" />
      {/* yarn with hairs */}
      <path d="M150 236V392" stroke={SLATE} strokeWidth="5" />
      {[262, 284, 300, 322, 340, 362, 378].map((y, i) => (
        <path
          key={y}
          d={i % 2 ? `M152 ${y}q14 -6 22 -20` : `M148 ${y}q-14 6 -24 -16`}
          stroke={SLATE}
          strokeWidth="1"
          fill="none"
        />
      ))}
      <Leader x1={226} y1={60} x2={252} y2={60} />
      <Label x={258} y={65} lines={["Front roller"]} />
      <Leader x1={172} y1={150} x2={252} y2={150} />
      <Label x={258} y={155} lines={["Wide spinning", "triangle"]} />
      <Leader x1={228} y1={210} x2={252} y2={226} />
      <Label x={258} y={231} lines={["Edge fibres", "escape the twist"]} />
      <Leader x1={176} y1={320} x2={252} y2={320} />
      <Label x={258} y={325} lines={["Hairy yarn"]} />
    </svg>
  );
}

export function CompactDiagram() {
  const fibres = Array.from({ length: 9 }, (_, i) => 112 + i * 9.5);
  return (
    <svg viewBox="0 0 420 400" role="img" aria-labelledby="compact-d-title">
      <title id="compact-d-title">
        Compact spinning: the fibre ribbon is condensed before it is twisted, so the spinning
        triangle almost disappears and the fibres are bound into the core of the yarn.
      </title>
      <rect x="24" y="40" width="200" height="40" rx="2" fill={WARM} />
      {/* condensing zone */}
      <rect x="96" y="84" width="108" height="92" rx="2" fill="none" stroke={TEAL} strokeWidth="1.5" strokeDasharray="4 3" />
      {[100, 118, 136, 154].map((y) => (
        <circle key={y} cx="196" cy={y} r="2" fill={TEAL} />
      ))}
      {fibres.map((x, i) => (
        <path
          key={i}
          d={`M${x} 80C${x} 120 ${146 + i} 140 ${146 + i} 172`}
          stroke={DEEP}
          strokeWidth="1.2"
          strokeOpacity="0.75"
          fill="none"
        />
      ))}
      {/* delivery nip and tiny triangle */}
      <rect x="120" y="172" width="60" height="14" rx="2" fill={WARM} />
      <path d="M146 186H154L150 204Z" fill={TEAL} />
      <path d="M150 204V392" stroke={TEAL} strokeWidth="5" />
      {[228, 252, 276, 300, 324, 348, 372].map((y) => (
        <path key={y} d={`M147.5 ${y}l5 -7`} stroke={DEEP} strokeWidth="1.2" />
      ))}
      <Leader x1={226} y1={60} x2={252} y2={60} />
      <Label x={258} y={65} lines={["Front roller"]} />
      <Leader x1={206} y1={128} x2={252} y2={128} />
      <Label x={258} y={133} lines={["Condensing zone:", "fibres drawn", "together"]} />
      <Leader x1={160} y1={196} x2={252} y2={212} />
      <Label x={258} y={217} lines={["Almost no", "spinning triangle"]} />
      <Leader x1={156} y1={320} x2={252} y2={320} />
      <Label x={258} y={325} lines={["Fibres bound", "into the core"]} />
    </svg>
  );
}
