/**
 * Deterministic yarn-strand generator (no randomness at runtime, so SSR markup
 * is stable). Rebuilt from the approved reference, brand/patterns/yarn_strand.svg:
 *
 *   - a flat, rounded core with thin white diagonal twist hairlines
 *   - short, fine, mostly straight hairs rooted at the core edge, densest where
 *     fuzz(t) is high and getting shorter as it falls
 *   - the core runs grey → Veola Teal → Deep Teal through a gradient
 */

export type StrandOptions = {
  width: number;
  height: number;
  seed: number;
  /** core gradient stops, left to right */
  stops: { offset: number; color: string }[];
  /** 0..1 density of loose hairs along the strand (t = 0 at the left edge) */
  fuzz: (t: number) => number;
  /** 0..1 multiplier on hair length along the strand */
  reach?: (t: number) => number;
  fibres: number;
  maxLen: number;
  coreHalf: number;
  /** stroke width range of the hairs */
  strokeW?: [number, number];
  /** opacity range of the hairs */
  opacity?: [number, number];
  /** spacing of the twist hairlines */
  twistStep?: number;
};

export type StrandPath = { d: string; stroke: string; w: number; o: number };
export type StrandData = {
  core: { x: number; y: number; w: number; h: number; rx: number };
  twist: string;
  fibreLayers: StrandPath[][]; // three layers that settle at different rates
  cy: number;
};

/** Hair colour and core grey, taken from the reference strand. */
export const HAIR = "#8A8C8C";
export const CORE_GREY = "#9FA1A1";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const r1 = (n: number) => Math.round(n * 10) / 10;
const pick = <T,>(list: readonly T[], r: number) => list[Math.min(list.length - 1, Math.floor(r * list.length))];

export function buildStrand(o: StrandOptions): StrandData {
  const rand = rng(o.seed);
  const W = o.width;
  const cy = o.height / 2;
  const h = o.coreHalf;
  const reach = o.reach ?? (() => 1);
  const [wMin, wMax] = o.strokeW ?? [0.5, 1.2];
  const [oMin, oMax] = o.opacity ?? [0.3, 0.7];
  const widths = [wMin, (wMin + wMax) / 2, wMax].map(r1);
  const opacities = [0, 1, 2, 3].map((i) => Math.round(lerp(oMin, oMax, i / 3) * 100) / 100);

  // ---- core + twist hairlines
  const core = { x: -20, y: cy - h, w: W + 40, h: h * 2, rx: h };
  const step = o.twistStep ?? 9.4;
  const slant = h * 1.2;
  let twist = "";
  for (let x = -20; x < W + 20; x += step) {
    twist += `M${r1(x)} ${r1(cy + h)}L${r1(x + slant)} ${r1(cy - h)}`;
  }

  // ---- hairs: rooted at the core edge, pointing outward, short and nearly straight
  const layers: Map<string, StrandPath & { ds: string[] }>[] = [new Map(), new Map(), new Map()];
  const t0 = -20 / W;
  let made = 0;
  let guard = 0;
  while (made < o.fibres && guard < o.fibres * 60) {
    guard++;
    const t = lerp(t0, 1, rand());
    const density = o.fuzz(Math.max(0, t));
    if (rand() > density) continue;
    made++;
    const fx = t * W;
    const side = rand() < 0.5 ? -1 : 1; // -1 = up, 1 = down
    const root = cy + side * (h - rand() * 2.5);
    const len = o.maxLen * reach(Math.max(0, t)) * (0.18 + 0.82 * Math.pow(rand(), 1.3));
    const dev = (rand() - 0.5) * 2 * ((55 * Math.PI) / 180); // within ±55° of the outward normal
    const tx = fx + Math.sin(dev) * len;
    const ty = root + side * Math.cos(dev) * len;
    // gentle bend: control point pushed off the chord by up to 30% of its length
    const bend = (rand() - 0.5) * 0.6 * len;
    const mx = (fx + tx) / 2 + Math.cos(dev) * bend;
    const my = (root + ty) / 2 - side * Math.sin(dev) * bend;
    const d = `M${r1(fx)} ${r1(root)}Q${r1(mx)} ${r1(my)} ${r1(tx)} ${r1(ty)}`;
    const w = pick(widths, rand());
    const op = pick(opacities, rand());
    const layer = layers[Math.floor(rand() * 3)];
    const key = `${w}|${op}`;
    const entry = layer.get(key);
    if (entry) entry.ds.push(d);
    else layer.set(key, { stroke: HAIR, w, o: op, d: "", ds: [d] });
  }
  const fibreLayers = layers.map((m) =>
    [...m.values()].map((v) => ({ stroke: v.stroke, w: v.w, o: v.o, d: v.ds.join("") })),
  );
  return { core, twist, fibreLayers, cy };
}

/** Smoothstep helper for fuzz / reach curves */
export const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
