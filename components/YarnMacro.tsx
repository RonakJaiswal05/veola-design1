"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Fig. 2: the same cotton, two yarns. A drawn macro of one yarn on a dark field,
 * like a microscope plate. As the reader scrolls, the loose edge fibres of ring-spun
 * yarn are bound into the core, and the yarn becomes compact. Under reduced motion
 * the two states sit side by side, still.
 *
 * Performance: the twisted body of the yarn is drawn once per size into two small
 * offscreen bitmaps (ring and compact) and crossfaded per frame. Only the edge fibres,
 * which retract one by one, are drawn as vectors each frame, batched into a handful
 * of strokes. The dark field is CSS, not canvas.
 */

type Fibre = { phase: number; rho: number; lum: number; wob: number };
type Hair = { x: number; side: 1 | -1; tilt: number; len: number; curl: number; t0: number; min: number; w: number };
type Geom = { fibres: Fibre[]; hairs: Hair[]; hairA: number };

const TEAL = "#14a8a6"; // graphics only, never text

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function makeGeom(small: boolean): Geom {
  const r = mulberry32(20081975);
  const fibres: Fibre[] = Array.from({ length: small ? 120 : 190 }, () => ({
    phase: r() * Math.PI * 2,
    rho: 0.35 + 0.65 * Math.sqrt(r()),
    lum: r(),
    wob: r() * Math.PI * 2,
  }));
  const hairs: Hair[] = Array.from({ length: small ? 210 : 340 }, () => {
    const long = r();
    return {
      x: -0.04 + r() * 1.08,
      side: r() < 0.5 ? 1 : -1,
      tilt: (r() - 0.35) * 2.1,
      len: 0.25 + 1.55 * long * long,
      curl: (r() - 0.5) * 1.6,
      t0: 0.04 + r() * 0.5,
      min: 0.05 + r() * 0.09,
      w: 0.6 + r() * 0.7,
    };
  });
  // the hair the "A" callout points at: a long one on the upper side, left of centre
  let hairA = 0;
  let best = -1;
  hairs.forEach((h, i) => {
    if (h.side === -1 && h.x > 0.4 && h.x < 0.5 && Math.abs(h.tilt) < 0.6 && h.len > best) {
      best = h.len;
      hairA = i;
    }
  });
  hairs[hairA].len = Math.max(hairs[hairA].len, 1.5);
  hairs[hairA].tilt = -0.25;
  return { fibres, hairs, hairA };
}

type Frame = {
  W: number;
  H: number;
  cy: number;
  D: number;
  angle: number;
};

function frameFor(W: number, H: number): Frame {
  const small = W < 700;
  return {
    W,
    H,
    cy: H * (small ? 0.6 : 0.55),
    D: small ? Math.min(W * 0.2, 84) : Math.min(H * 0.15, 136),
    angle: small ? -0.12 : -0.07,
  };
}

/** Rotate a point about the frame centre, the same way the canvas is rotated. */
function rot(f: Frame, x: number, y: number) {
  const cx = f.W / 2;
  const c = Math.cos(f.angle);
  const s = Math.sin(f.angle);
  const dx = x - cx;
  const dy = y - f.cy;
  return { x: cx + dx * c - dy * s, y: f.cy + dx * s + dy * c };
}

function hairTip(f: Frame, h: Hair, ext: number, p: number) {
  const ax = h.x * f.W;
  // rooted just inside the yarn body, which narrows as the yarn turns compact
  const ay = f.cy + h.side * (f.D / 2) * (0.99 - 0.24 * p) * 0.9;
  const L = h.len * f.D * ext;
  const nx = Math.sin(h.tilt);
  const ny = h.side * Math.cos(h.tilt);
  return { ax, ay, tx: ax + nx * L, ty: ay + ny * L, nx, ny, L };
}

function hairExt(h: Hair, p: number) {
  return h.min + (1 - h.min) * (1 - smooth(h.t0, h.t0 + 0.4, p));
}

/* ---------- the yarn body, pre-rendered ---------- */

type Body = { canvas: HTMLCanvasElement; half: number };

/** Body radius at full looseness; the compact state is this, scaled down. */
const R_LOOSE = 1.1;
const R_TIGHT = 1.1 - 0.24;

/**
 * One state of the twisted body, unrotated, as a horizontal band 1.2 W wide.
 * Both states share the twist pitch and the fibre phases, so their crossfade reads
 * as one yarn tightening, not two yarns overlaid.
 */
function renderBody(f: Frame, g: Geom, dpr: number, compact: boolean): Body {
  const { W, D } = f;
  const R = (D / 2) * R_LOOSE;
  const half = Math.ceil(R * 1.18 + 4);
  const c = document.createElement("canvas");
  c.width = Math.ceil(W * 1.2 * dpr);
  c.height = Math.ceil(half * 2 * dpr);
  const ctx = c.getContext("2d");
  if (!ctx) return { canvas: c, half };
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const x0 = W * 0.1; // bitmap x = scene x + 0.1 W
  const cy = half;

  // body volume: a faint band so the twisted fibres read as a round yarn
  const band = ctx.createLinearGradient(0, cy - R, 0, cy + R);
  band.addColorStop(0, "rgba(255,255,255,0)");
  band.addColorStop(0.5, `rgba(255,255,255,${compact ? 0.1 : 0.07})`);
  band.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = band;
  ctx.fillRect(0, cy - R, W * 1.2, R * 2);

  // twisted fibres: back halves dim, front halves bright
  const pitch = D * 2.25;
  const brightShare = compact ? 0.26 : 0.12;
  const loose = compact ? 0 : 1;
  const step = W < 700 ? 5 : 6;
  const back = new Path2D();
  const front = new Path2D();
  const bright = new Path2D();
  for (const fb of g.fibres) {
    let prevFront: boolean | null = null;
    for (let x = -W * 0.1; x <= W * 1.1; x += step) {
      const th = (2 * Math.PI * x) / pitch + fb.phase;
      const wob = loose * 0.14 * Math.sin(x / (D * 0.9) + fb.wob);
      const y = cy + R * (fb.rho + wob) * Math.sin(th);
      const isFront = Math.cos(th) >= 0;
      const path = isFront ? (fb.lum < brightShare ? bright : front) : back;
      if (isFront !== prevFront) path.moveTo(x + x0, y);
      else path.lineTo(x + x0, y);
      prevFront = isFront;
    }
  }
  ctx.lineCap = "round";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(214,208,196,0.16)";
  ctx.stroke(back);
  ctx.lineWidth = 1.05;
  ctx.strokeStyle = `rgba(247,244,237,${compact ? 0.7 : 0.42})`;
  ctx.stroke(front);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(255,253,248,0.82)";
  ctx.stroke(bright);
  return { canvas: c, half };
}

/** The canvas covers only this horizontal band of the plate: the yarn, its loose fibres and the leaders. */
type Band = { top: number; height: number };
type Scene = { f: Frame; g: Geom; dpr: number; band: Band; ring: Body; compact: Body };

function bandFor(f: Frame, full: boolean): Band {
  if (full) return { top: 0, height: f.H };
  const reach = f.D * 2.4 + (f.W / 2) * Math.abs(Math.sin(f.angle)) + 8;
  const top = Math.max(0, Math.floor(f.cy - reach));
  return { top, height: Math.min(f.H, Math.ceil(f.cy + reach)) - top };
}

function makeScene(W: number, H: number, dpr: number, full: boolean): Scene {
  const f = frameFor(W, H);
  const g = makeGeom(W < 700);
  return {
    f,
    g,
    dpr,
    band: bandFor(f, full),
    ring: renderBody(f, g, dpr, false),
    compact: renderBody(f, g, dpr, true),
  };
}

/* hair strokes are batched by width and by alpha, quantised to 1/20 */
const ALPHA_BINS = 21;

function draw(ctx: CanvasRenderingContext2D, s: Scene, p: number, callouts: boolean) {
  const { f, g, dpr, band } = s;
  const { W, cy } = f;
  // scene coordinates are the plate's; the canvas starts at the band's top
  ctx.setTransform(dpr, 0, 0, dpr, 0, -band.top * dpr);
  ctx.clearRect(0, band.top, W, band.height);

  ctx.save();
  ctx.translate(W / 2, cy);
  ctx.rotate(f.angle);
  ctx.translate(-W / 2, -cy);

  // the body: ring and compact crossfaded (additive, so the blend stays linear),
  // narrowing from the loose radius to the compact one
  const k = (R_LOOSE - (R_LOOSE - R_TIGHT) * p) / R_LOOSE;
  const half = s.ring.half;
  ctx.globalCompositeOperation = "lighter";
  if (p < 0.999) {
    ctx.globalAlpha = 1 - p;
    ctx.drawImage(s.ring.canvas, -W * 0.1, cy - half * k, W * 1.2, half * 2 * k);
  }
  if (p > 0.001) {
    ctx.globalAlpha = p;
    ctx.drawImage(s.compact.canvas, -W * 0.1, cy - half * k, W * 1.2, half * 2 * k);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  // protruding edge fibres: long and loose in ring yarn, bound in as the yarn turns compact
  const thin: (Path2D | null)[] = new Array(ALPHA_BINS).fill(null);
  const thick: (Path2D | null)[] = new Array(ALPHA_BINS).fill(null);
  const addHair = (path: Path2D, h: Hair, ext: number) => {
    const t = hairTip(f, h, ext, p);
    const cxp = t.ax + t.nx * t.L * 0.5 - t.ny * h.curl * t.L * 0.35;
    const cyp = t.ay + t.ny * t.L * 0.5 + t.nx * h.curl * t.L * 0.35;
    path.moveTo(t.ax, t.ay);
    path.quadraticCurveTo(cxp, cyp, t.tx, t.ty);
  };
  for (let i = 0; i < g.hairs.length; i++) {
    if (i === g.hairA) continue;
    const h = g.hairs[i];
    const ext = hairExt(h, p);
    if (ext < 0.02) continue;
    const bin = Math.round((0.22 + 0.38 * ext) * 20);
    const set = h.w < 0.95 ? thin : thick;
    addHair((set[bin] ??= new Path2D()), h, ext);
  }
  ctx.lineCap = "round";
  for (let b = 0; b < ALPHA_BINS; b++) {
    const a = b / 20;
    if (thin[b]) {
      ctx.lineWidth = 0.78;
      ctx.strokeStyle = `rgba(242,238,229,${a})`;
      ctx.stroke(thin[b]!);
    }
    if (thick[b]) {
      ctx.lineWidth = 1.12;
      ctx.strokeStyle = `rgba(242,238,229,${a})`;
      ctx.stroke(thick[b]!);
    }
  }
  // the fibre callout A points at: drawn last and brighter, so the leader ends on it
  const hA = g.hairs[g.hairA];
  const extA = hairExt(hA, p);
  if (extA >= 0.02) {
    const path = new Path2D();
    addHair(path, hA, extA);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = `rgba(242,238,229,${0.3 + 0.65 * extA})`;
    ctx.stroke(path);
  }
  ctx.restore();

  if (!callouts) return;
  // leader lines for the lettered callouts (Veola Teal is for graphics, never text)
  const aOn = 1 - smooth(0.28, 0.46, p);
  const bOn = smooth(0.62, 0.8, p);
  ctx.lineWidth = 1;
  ctx.strokeStyle = TEAL;
  ctx.fillStyle = TEAL;
  if (aOn > 0.01) {
    const t = hairTip(f, hA, extA, p);
    const tip = rot(f, t.tx, t.ty);
    const lab = calloutA(f);
    ctx.globalAlpha = aOn;
    ctx.beginPath();
    ctx.moveTo(lab.x, lab.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (bOn > 0.01) {
    const core = rot(f, W * (W < 700 ? 0.45 : 0.4), cy);
    const lab = calloutB(f);
    ctx.globalAlpha = bOn;
    ctx.beginPath();
    ctx.moveTo(lab.x, lab.y);
    ctx.lineTo(core.x, core.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(core.x, core.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Where the callout labels sit (their leader end). */
function calloutA(f: Frame) {
  return f.W < 700 ? { x: f.W * 0.08, y: f.cy - f.D * 1.6 } : { x: f.W * 0.55, y: f.cy - f.D * 1.95 };
}
function calloutB(f: Frame) {
  return f.W < 700 ? { x: f.W * 0.3, y: f.cy + f.D * 1.6 } : { x: f.W * 0.3, y: f.cy + f.D * 1.95 };
}

type Hooks = {
  /** after a resize: place anything that depends only on the frame */
  onSize?: (f: Frame) => void;
  /** after each drawn frame */
  onFrame?: (p: number) => void;
};

/**
 * Draws the plate into the canvas whenever p changes. With `full`, the canvas fills its own
 * box (the still plates); otherwise the plate is the stage and the canvas covers only the band.
 */
function useCanvas(
  stageRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  getP: () => number,
  hooks: Hooks,
  { callouts = true, full = false }: { callouts?: boolean; full?: boolean } = {},
) {
  const hooksRef = useRef(hooks);
  useEffect(() => {
    hooksRef.current = hooks;
  });
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let scene: Scene | null = null;
    let pending: { w: number; h: number } | null = null;
    let raf = 0;
    let last = -1;
    let visible = false;

    const build = () => {
      if (!pending) return;
      const { w, h } = pending;
      pending = null;
      // the drawn lines are hairlines: past 2x there is nothing more to see
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      scene = makeScene(w, h, dpr, full);
      const { band } = scene;
      if (!full) {
        canvas.style.top = `${band.top}px`;
        canvas.style.height = `${band.height}px`;
      }
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(band.height * dpr);
      hooksRef.current.onSize?.(scene.f);
      last = -1;
    };
    const render = () => {
      raf = 0;
      if (pending) build();
      if (!scene) return;
      const p = getP();
      if (Math.abs(p - last) < 0.0015) return;
      last = p;
      draw(ctx, scene, p, callouts);
      hooksRef.current.onFrame?.(p);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    const ro = new ResizeObserver(([e]) => {
      const box = e.contentRect;
      if (!box.width || !box.height) return;
      if (scene && pending === null && box.width === scene.f.W && box.height === scene.f.H) return;
      pending = { w: box.width, h: box.height };
      // build only once the plate is near the screen: no canvas work during page load
      if (visible) schedule();
    });
    ro.observe(full ? canvas : stage);
    let listening = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !listening) {
          window.addEventListener("scroll", schedule, { passive: true });
          listening = true;
          schedule();
        } else if (!visible && listening) {
          window.removeEventListener("scroll", schedule);
          listening = false;
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(stage);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stageRef, canvasRef, getP, callouts, full]);
}

function Scrubbed() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const aRef = useRef<HTMLParagraphElement>(null);
  const bRef = useRef<HTMLParagraphElement>(null);
  const markRef = useRef<HTMLElement>(null);
  const stateRef = useRef("ring");

  const getP = useCallback(() => {
    const s = sectionRef.current;
    const st = stageRef.current;
    if (!s || !st) return 0;
    const r = s.getBoundingClientRect();
    const travel = r.height - st.offsetHeight;
    const raw = travel > 0 ? clamp(-r.top / travel) : 0;
    return smooth(0.08, 0.9, raw);
  }, []);

  const onSize = useCallback((f: Frame) => {
    const a = calloutA(f);
    const b = calloutB(f);
    aRef.current?.style.setProperty("--x", `${a.x}px`);
    aRef.current?.style.setProperty("--y", `${a.y}px`);
    bRef.current?.style.setProperty("--x", `${b.x}px`);
    bRef.current?.style.setProperty("--y", `${b.y}px`);
  }, []);

  // per frame: only opacity and transform, so the browser composites and never lays out
  const onFrame = useCallback((p: number) => {
    const st = stageRef.current;
    if (!st) return;
    const state = p < 0.5 ? "ring" : "compact";
    if (state !== stateRef.current) {
      stateRef.current = state;
      st.dataset.state = state;
    }
    markRef.current?.style.setProperty("transform", `translateX(${(p * 103).toFixed(1)}px)`);
    aRef.current?.style.setProperty("opacity", (1 - smooth(0.28, 0.46, p)).toFixed(3));
    bRef.current?.style.setProperty("opacity", smooth(0.62, 0.8, p).toFixed(3));
  }, []);

  useCanvas(stageRef, canvasRef, getP, { onSize, onFrame });

  return (
    <div className="macro__track" ref={sectionRef}>
      <div className="macro__stage" ref={stageRef} data-state="ring">
        <canvas ref={canvasRef} className="macro__canvas" aria-hidden="true" />
        <div className="wrap macro__copy">
          <h2 id="macro-title" className="t-statement">
            The same cotton, two yarns.
          </h2>
          <p className="macro__state" aria-hidden="true">
            <span className="macro__state-ring">Conventional ring yarn</span>
            <span className="macro__state-compact">Veola compact yarn</span>
          </p>
          <div className="macro__scale" aria-hidden="true">
            <span>Ring-spun</span>
            <i>
              <em ref={markRef} />
            </i>
            <span>Compact</span>
          </div>
        </div>
        <p className="macro__callout macro__callout--a" ref={aRef}>
          <b>A</b> Edge fibres escape the twist and stick out of the yarn.
        </p>
        <p className="macro__callout macro__callout--b" ref={bRef} style={{ opacity: 0 }}>
          <b>B</b> Condensed before twist, the fibres are bound into the core.
        </p>
        <div className="wrap macro__foot">
          <Caption />
        </div>
      </div>
      <div className="wrap macro__cap--after">
        <Caption />
      </div>
    </div>
  );
}

function Caption({ fig = 2, link = true }: { fig?: number; link?: boolean }) {
  return (
    <p className="macro__cap">
      <a href={`#fig-${fig}`} className="plate__fig">
        Fig. {fig}
      </a>{" "}
      Drawn illustration of the same cotton spun two ways. Macro photographs to be supplied by
      Indorama.{link ? <> <Link href="/why-veola">Why compact yarn runs better</Link></> : null}
    </p>
  );
}

const NO_HOOKS: Hooks = {};
const STILL = { callouts: false, full: true };

function StillPanel({ p, title, callout }: { p: number; title: string; callout: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const getP = useCallback(() => p, [p]);
  useCanvas(stageRef, canvasRef, getP, NO_HOOKS, STILL);
  return (
    <figure className="macro__still" ref={stageRef}>
      <canvas ref={canvasRef} className="macro__canvas" aria-hidden="true" />
      <figcaption>
        <b>{title}</b>
        {callout}
      </figcaption>
    </figure>
  );
}

/** Both states side by side, still: the reduced-motion Fig. 2, and the plate on Why Veola. */
export function YarnMacroStill({ fig = 2, link = true }: { fig?: number; link?: boolean }) {
  return (
    <div className="macro__static">
      <div className="wrap">
        <h2 id="macro-title" className="t-statement">
          The same cotton, two yarns.
        </h2>
        <div className="macro__pair">
          <StillPanel p={0} title="A. Conventional ring yarn" callout="Edge fibres escape the twist and stick out of the yarn." />
          <StillPanel p={1} title="B. Veola compact yarn" callout="Condensed before twist, the fibres are bound into the core." />
        </div>
        <Caption fig={fig} link={link} />
      </div>
    </div>
  );
}

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function YarnMacro() {
  const reduce = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  return reduce ? <YarnMacroStill /> : <Scrubbed />;
}
