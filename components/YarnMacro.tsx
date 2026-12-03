"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/**
 * Fig. 2: the same cotton, two yarns. A drawn macro of one yarn on a dark field,
 * like a microscope plate. As the reader scrolls, the loose edge fibres of ring-spun
 * yarn are bound into the core, and the yarn becomes compact. Under reduced motion
 * the two states sit side by side, still.
 */

type Fibre = { phase: number; rho: number; lum: number; wob: number };
type Hair = { x: number; side: 1 | -1; tilt: number; len: number; curl: number; t0: number; min: number; w: number };
type Geom = { fibres: Fibre[]; hairs: Hair[]; hairA: number };

const INK = "#1f2a44";
const FIELD = "#283453"; // ink, lifted 6% toward white: the lit centre of the dark field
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

function draw(ctx: CanvasRenderingContext2D, f: Frame, g: Geom, p: number, dpr: number, callouts: boolean) {
  const { W, H, cy, D } = f;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  // dark-field light: a soft lit band along the yarn, falling off to the plate edge
  const glow = ctx.createRadialGradient(W / 2, cy, D * 0.4, W / 2, cy, Math.max(W, H) * 0.62);
  glow.addColorStop(0, FIELD);
  glow.addColorStop(1, INK);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(W / 2, cy);
  ctx.rotate(f.angle);
  ctx.translate(-W / 2, -cy);

  // body volume: a faint band so the twisted fibres read as a round yarn
  const loose = 1 - p;
  // compact yarn is tighter: the same fibres in a narrower, more lustrous body
  const R = (D / 2) * (1.1 - 0.24 * p);
  const band = ctx.createLinearGradient(0, cy - R, 0, cy + R);
  band.addColorStop(0, "rgba(255,255,255,0)");
  band.addColorStop(0.5, `rgba(255,255,255,${0.07 + 0.03 * p})`);
  band.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = band;
  ctx.fillRect(-W * 0.1, cy - R, W * 1.2, R * 2);

  // twisted fibres: back halves dim, front halves bright
  const pitch = D * (2.5 - 0.5 * p);
  const brightShare = 0.12 + 0.14 * p;
  const step = W < 700 ? 6 : 7;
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
      if (isFront !== prevFront) path.moveTo(x, y);
      else path.lineTo(x, y);
      prevFront = isFront;
    }
  }
  ctx.lineCap = "round";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(214,208,196,0.16)";
  ctx.stroke(back);
  ctx.lineWidth = 1.05;
  ctx.strokeStyle = `rgba(247,244,237,${0.42 + 0.28 * p})`;
  ctx.stroke(front);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(255,253,248,0.82)";
  ctx.stroke(bright);

  // protruding edge fibres: long and loose in ring yarn, bound in as the yarn turns compact
  const strokeHair = (h: Hair, ext: number, w: number, a: number) => {
    const t = hairTip(f, h, ext, p);
    const cxp = t.ax + t.nx * t.L * 0.5 - t.ny * h.curl * t.L * 0.35;
    const cyp = t.ay + t.ny * t.L * 0.5 + t.nx * h.curl * t.L * 0.35;
    ctx.beginPath();
    ctx.moveTo(t.ax, t.ay);
    ctx.quadraticCurveTo(cxp, cyp, t.tx, t.ty);
    ctx.lineWidth = w;
    ctx.strokeStyle = `rgba(242,238,229,${a})`;
    ctx.stroke();
  };
  g.hairs.forEach((h, i) => {
    if (i === g.hairA) return;
    const ext = hairExt(h, p);
    if (ext >= 0.02) strokeHair(h, ext, h.w, 0.22 + 0.38 * ext);
  });
  // the fibre callout A points at: drawn last and brighter, so the leader ends on it
  const hA = g.hairs[g.hairA];
  const extA = hairExt(hA, p);
  if (extA >= 0.02) strokeHair(hA, extA, 1.6, 0.3 + 0.65 * extA);
  ctx.restore();

  if (!callouts) return;
  // leader lines for the lettered callouts (Veola Teal is for graphics, never text)
  const aOn = 1 - smooth(0.28, 0.46, p);
  const bOn = smooth(0.62, 0.8, p);
  ctx.lineWidth = 1;
  ctx.strokeStyle = TEAL;
  ctx.fillStyle = TEAL;
  if (aOn > 0.01) {
    const h = g.hairs[g.hairA];
    const t = hairTip(f, h, hairExt(h, p), p);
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

function useCanvas(
  stageRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  getP: () => number,
  onFrame?: (f: Frame, p: number) => void,
  callouts = true,
) {
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = frameFor(1, 1);
    let geom = makeGeom(false);
    let dpr = 1;
    let raf = 0;
    let last = -1;
    let visible = false;
    let sized = false;

    const render = (force = false) => {
      raf = 0;
      const p = getP();
      if (!force && Math.abs(p - last) < 0.0015) return;
      last = p;
      draw(ctx, frame, geom, p, dpr, callouts);
      onFrame?.(frame, p);
    };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      frame = frameFor(r.width, r.height);
      geom = makeGeom(r.width < 700);
      sized = true;
      // draw only once the plate is near the screen: no canvas work during page load
      if (visible) render(true);
    };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => render());
    };
    let listening = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !listening) {
          window.addEventListener("scroll", onScroll, { passive: true });
          listening = true;
          if (sized) render(true);
        } else if (!visible && listening) {
          window.removeEventListener("scroll", onScroll);
          listening = false;
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(stage);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stageRef, canvasRef, getP, onFrame, callouts]);
}

function Scrubbed() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const aRef = useRef<HTMLParagraphElement>(null);
  const bRef = useRef<HTMLParagraphElement>(null);

  const getP = useCallback(() => {
    const s = sectionRef.current;
    const st = stageRef.current;
    if (!s || !st) return 0;
    const r = s.getBoundingClientRect();
    const travel = r.height - st.offsetHeight;
    const raw = travel > 0 ? clamp(-r.top / travel) : 0;
    return smooth(0.1, 0.86, raw);
  }, []);

  const onFrame = useCallback((f: Frame, p: number) => {
    const st = stageRef.current;
    if (!st) return;
    st.style.setProperty("--p", p.toFixed(3));
    st.dataset.state = p < 0.5 ? "ring" : "compact";
    const a = calloutA(f);
    const b = calloutB(f);
    aRef.current?.style.setProperty("--x", `${a.x}px`);
    aRef.current?.style.setProperty("--y", `${a.y}px`);
    bRef.current?.style.setProperty("--x", `${b.x}px`);
    bRef.current?.style.setProperty("--y", `${b.y}px`);
    aRef.current?.style.setProperty("opacity", String(1 - smooth(0.28, 0.46, p)));
    bRef.current?.style.setProperty("opacity", String(smooth(0.62, 0.8, p)));
  }, []);

  useCanvas(stageRef, canvasRef, getP, onFrame);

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
              <em />
            </i>
            <span>Compact</span>
          </div>
        </div>
        <p className="macro__callout macro__callout--a" ref={aRef}>
          <b>A</b> Edge fibres escape the twist and stick out of the yarn.
        </p>
        <p className="macro__callout macro__callout--b" ref={bRef}>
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

function StillPanel({ p, title, callout }: { p: number; title: string; callout: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const getP = useCallback(() => p, [p]);
  useCanvas(stageRef, canvasRef, getP, undefined, false);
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
