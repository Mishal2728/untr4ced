import { useEffect, useRef, useState } from 'react';

import iconSrc from '@/pages/logo/untr4ced-icon.png?inline';
import { getLenis } from './SmoothScroll';

/**
 * CRT intro: the untr4ced icon powers on like an old CRT monitor — scanlines,
 * RGB split and glitch slices that settle down — the eyes glance left, then
 * right, and the site is revealed with a CRT power-off.
 */

// timeline (ms)
const POWER_ON = 520; // bright line → picture expands vertically
const UNSTABLE_END = 2100; // glitching / RGB split decays until here
const REVEAL_AT = 3750; // after the eyes look left → right, CRT power-off

// Eye glance keyframes: [time ms, look]; look +1 = right (the logo's own pose), -1 = left.
const EYE_KEYS: [number, number][] = [
  [0, 1],
  [2250, 1],
  [2480, -1], // glance left
  [3000, -1], // hold
  [3260, 1], // glance right
];

// Eye geometry in source-image pixels (untr4ced-icon.png is 640×525).
// The original eye pixels are erased and redrawn every frame so the iris can move.
const EYE_CLEAR: [number, number, number, number][] = [
  [198, 292, 124, 38], // x, y, w, h — only eye pixels live inside these boxes
  [318, 299, 112, 39],
];
const EYES = [
  { cx: 259, cy: 310.5 },
  { cx: 378, cy: 317.5 },
];
const EYE_RX = 53;
const EYE_RY = 13;
const IRIS_R = 40;
const IRIS_TRAVEL = 35; // iris centre offset at look = ±1
const GLINT = { dx: -2, dy: 2, r: 3.2 };

const RED = 'rgb(255,42,42)';
const CYAN = 'rgb(40,200,255)';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

/** Eye direction at time t, eased between keyframes. */
function eyeLook(t: number) {
  for (let i = 1; i < EYE_KEYS.length; i += 1) {
    const [t1, v1] = EYE_KEYS[i];
    if (t <= t1) {
      const [t0, v0] = EYE_KEYS[i - 1];
      return v0 + (v1 - v0) * easeInOutCubic(clamp01((t - t0) / (t1 - t0)));
    }
  }
  return EYE_KEYS[EYE_KEYS.length - 1][1];
}

/** Copy `src`'s shape into `dst`, filled with a flat colour. */
function tintInto(dst: HTMLCanvasElement, src: HTMLCanvasElement, color: string) {
  const x = dst.getContext('2d')!;
  x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, dst.width, dst.height);
  x.drawImage(src, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = color;
  x.fillRect(0, 0, dst.width, dst.height);
  x.globalCompositeOperation = 'source-over';
}

const makeCanvas = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

// Decided synchronously so the overlay is part of the very first paint —
// setting it from an effect let the home page flash before the intro.
const shouldPlayIntro = () => {
  if (typeof window === 'undefined') return false;
  const onHome = window.location.pathname === '/' || window.location.pathname === '';
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  // Plays on every full load / reload of the home page only. It's decided once,
  // when the app first mounts — so reloading /pricing, /services … never shows it,
  // and navigating to Home from another page inside the site doesn't either.
  return onHome && !reducedMotion;
};

export function BootSequence() {
  const [active, setActive] = useState(shouldPlayIntro);
  const [reveal, setReveal] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) { setActive(false); return undefined; }

    // --- scroll lock ---
    // Lenis ignores overflow:hidden (autoToggle is off), so it must be stopped
    // explicitly — otherwise the wheel scrolls the page behind the intro.
    const lenis = getLenis();
    lenis?.scrollTo(0, { immediate: true, force: true });
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    let unlocked = false;
    const unlockScroll = () => {
      if (unlocked) return;
      unlocked = true;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
    };

    // --- canvas + layers ---
    const img = new Image();
    let ready = false;
    let W = 0;
    let H = 0;
    let PAD = 0;
    let white: HTMLCanvasElement | null = null;
    let red: HTMLCanvasElement | null = null;
    let cyan: HTMLCanvasElement | null = null;
    let base: HTMLCanvasElement | null = null; // icon with the eyes erased
    let shape: HTMLCanvasElement | null = null; // icon + eyes at the current look
    let eyesC: HTMLCanvasElement | null = null; // just the eyes (no clip → no AA rim)
    let lastLook = Number.NaN;

    // redraw the eyes at `look` and refresh the three colour layers
    const buildLayers = (look: number) => {
      if (!base || !shape || !eyesC || !white || !red || !cyan) return;
      const k = W / img.naturalWidth;
      // eyes on their own layer: sclera, iris punched out, glint (always inside the sclera)
      const e2 = eyesC.getContext('2d')!;
      e2.globalCompositeOperation = 'source-over';
      e2.clearRect(0, 0, W, H);
      e2.fillStyle = '#ffffff';
      for (const e of EYES) {
        e2.beginPath();
        e2.ellipse(e.cx * k, e.cy * k, EYE_RX * k, EYE_RY * k, 0, 0, Math.PI * 2);
        e2.fill();
      }
      e2.globalCompositeOperation = 'destination-out';
      for (const e of EYES) {
        e2.beginPath();
        e2.arc((e.cx + IRIS_TRAVEL * look) * k, e.cy * k, IRIS_R * k, 0, Math.PI * 2);
        e2.fill();
      }
      e2.globalCompositeOperation = 'source-over';
      for (const e of EYES) {
        e2.beginPath();
        e2.arc((e.cx + IRIS_TRAVEL * look + GLINT.dx) * k, (e.cy + GLINT.dy) * k, Math.max(1, GLINT.r * k), 0, Math.PI * 2);
        e2.fill();
      }
      const s = shape.getContext('2d')!;
      s.globalCompositeOperation = 'source-over';
      s.clearRect(0, 0, W, H);
      s.drawImage(base, 0, 0);
      s.drawImage(eyesC, 0, 0);
      tintInto(white, shape, '#f4f4f5');
      tintInto(red, shape, RED);
      tintInto(cyan, shape, CYAN);
      lastLook = look;
    };
    const frameC = document.createElement('canvas');
    const fx = frameC.getContext('2d')!;

    const size = () => {
      if (!img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const maxW = Math.min(window.innerWidth * 0.66, 420);
      const maxH = window.innerHeight * 0.46;
      const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
      // never 0 — drawImage() throws on zero-sized canvases (tiny/hidden viewports)
      const cssW = Math.max(1, Math.round(img.naturalWidth * scale));
      const cssH = Math.max(1, Math.round(img.naturalHeight * scale));
      PAD = Math.round(24 * dpr); // room for RGB split / glitch shifts
      W = Math.round(cssW * dpr);
      H = Math.round(cssH * dpr);
      canvas.width = W + PAD * 2;
      canvas.height = H;
      canvas.style.width = `${cssW + (PAD * 2) / dpr}px`;
      canvas.style.height = `${cssH}px`;
      frameC.width = canvas.width;
      frameC.height = canvas.height;
      const k = W / img.naturalWidth;
      base = makeCanvas(W, H);
      const b = base.getContext('2d')!;
      b.drawImage(img, 0, 0, W, H);
      b.globalCompositeOperation = 'destination-out';
      for (const [x, y, w, h] of EYE_CLEAR) {
        b.fillRect(Math.floor(x * k), Math.floor(y * k), Math.ceil(w * k) + 1, Math.ceil(h * k) + 1);
      }
      b.globalCompositeOperation = 'source-over';
      shape = makeCanvas(W, H);
      eyesC = makeCanvas(W, H);
      white = makeCanvas(W, H);
      red = makeCanvas(W, H);
      cyan = makeCanvas(W, H);
      lastLook = Number.NaN; // force a rebuild at the new size
    };

    // --- animation loop ---
    let start = 0;
    let raf = 0;
    let finished = false;
    let revealQueued = false;
    const timers: number[] = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      setReveal(true); // CRT power-off
      timers.push(window.setTimeout(() => { setActive(false); unlockScroll(); }, 640));
    };
    finishRef.current = finish;
    timers.push(window.setTimeout(finish, 9000)); // failsafe

    const frame = (now: number) => {
      if (!finished) raf = requestAnimationFrame(frame);
      if (!ready || !white || !red || !cyan) return;
      if (!start) start = now;
      const t = now - start;
      const look = eyeLook(t);
      if (Math.abs(look - lastLook) > 0.001 || Number.isNaN(lastLook)) buildLayers(look);
      const cw = canvas.width;
      const ch = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // instability: 1 → 0 between power-on and UNSTABLE_END (eased), small residual afterwards
      const u = 1 - clamp01((t - POWER_ON) / (UNSTABLE_END - POWER_ON));
      const inst = t < POWER_ON ? 1 : u * u;

      // 1) compose picture with RGB split into the frame buffer
      fx.clearRect(0, 0, cw, ch);
      fx.globalCompositeOperation = 'lighter';
      const split = (1.2 + inst * 14 + (Math.random() < inst * 0.3 ? Math.random() * 10 : 0)) * dpr;
      const jitterY = (Math.random() < inst * 0.25 ? (Math.random() - 0.5) * 10 : 0) * dpr;
      fx.globalAlpha = 0.85;
      fx.drawImage(red, PAD + split, jitterY);
      fx.drawImage(cyan, PAD - split, jitterY);
      fx.globalAlpha = 1;
      fx.drawImage(white, PAD, jitterY);
      fx.globalCompositeOperation = 'source-over';

      // static snow over the picture while unstable
      if (inst > 0.02) {
        const n = Math.floor(inst * 160);
        for (let i = 0; i < n; i += 1) {
          fx.globalAlpha = Math.random() * 0.5 * inst + 0.05;
          fx.fillStyle = Math.random() < 0.2 ? RED : '#ffffff';
          fx.fillRect(Math.random() * cw, Math.random() * ch, (1 + Math.random() * 3) * dpr, dpr);
        }
        fx.globalAlpha = 1;
      }

      // scanlines (cut thin dark rows out of the picture)
      fx.globalCompositeOperation = 'destination-out';
      fx.fillStyle = 'rgba(0,0,0,0.55)';
      const gapPx = Math.max(2, Math.round(3 * dpr));
      for (let y = 0; y < ch; y += gapPx) fx.fillRect(0, y, cw, Math.max(1, Math.round(dpr)));
      fx.globalCompositeOperation = 'source-over';

      // rolling bright scan bar
      const barY = ((t * 0.18) % (ch + 160 * dpr)) - 80 * dpr;
      const grad = fx.createLinearGradient(0, barY - 40 * dpr, 0, barY + 40 * dpr);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.10)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      fx.globalCompositeOperation = 'source-atop';
      fx.fillStyle = grad;
      fx.fillRect(0, barY - 40 * dpr, cw, 80 * dpr);
      fx.globalCompositeOperation = 'source-over';

      // 2) blit to screen (with power-on expansion + glitch slices)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      if (t < POWER_ON) {
        const p = t / POWER_ON;
        if (p < 0.3) {
          // thin bright line growing from the centre
          const lw = cw * (p / 0.3);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(255,255,255,0.9)';
          ctx.shadowBlur = 18 * dpr;
          ctx.fillRect((cw - lw) / 2, ch / 2 - dpr, lw, 2 * dpr);
          ctx.shadowBlur = 0;
        } else {
          // picture expands vertically, over-exposed
          const s = Math.max(0.01, ((p - 0.3) / 0.7) ** 2);
          const hh = ch * s;
          ctx.globalAlpha = 1;
          ctx.drawImage(frameC, 0, (ch - hh) / 2, cw, hh);
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 1 - s;
          ctx.drawImage(frameC, 0, (ch - hh) / 2, cw, hh);
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
        }
      } else {
        // brightness flicker
        ctx.globalAlpha = Math.random() < 0.03 + inst * 0.25 ? 0.6 + Math.random() * 0.3 : 1;
        ctx.drawImage(frameC, 0, 0);
        ctx.globalAlpha = 1;

        // glitch slices — frequent at first, rare once stable
        const glitchChance = inst > 0.02 ? 0.25 + inst * 0.6 : 0.015;
        if (Math.random() < glitchChance) {
          const bands = 1 + Math.floor(Math.random() * (1 + inst * 4));
          for (let i = 0; i < bands; i += 1) {
            const by = Math.random() * ch;
            const bh = (3 + Math.random() * (6 + inst * 22)) * dpr;
            const shift = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * (6 + inst * 26)) * dpr;
            ctx.clearRect(0, by, cw, bh);
            ctx.drawImage(frameC, 0, by, cw, bh, shift, by, cw, bh);
          }
        }

        if (!revealQueued && t >= REVEAL_AT) {
          revealQueued = true;
          finish();
        }
      }
    };

    img.onload = () => { size(); ready = true; };
    img.onerror = () => finish();
    img.src = iconSrc;
    window.addEventListener('resize', size);
    raf = requestAnimationFrame(frame);

    // skip: Esc / Enter / Space or click anywhere. Runs in the capture phase so
    // the shell (Ctrl+`) and command palette (Ctrl+K) can't open hidden behind it.
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if ((e.ctrlKey || e.metaKey) && ['k', 'K', '`'].includes(e.key)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (['Escape', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKey, true);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(window.clearTimeout);
      window.removeEventListener('resize', size);
      window.removeEventListener('keydown', onKey, true);
      unlockScroll();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className={`intro-overlay pixel-intro ${reveal ? 'intro-crtoff' : ''}`}
      role="status"
      aria-label="Loading untr4ced"
      onClick={() => finishRef.current()}
    >
      <div className="intro-screen pixel-intro-screen">
        <canvas ref={canvasRef} className="crt-intro-art" aria-hidden="true" />
      </div>

      <div className="pixel-intro-skip" aria-hidden="true">click or press esc to skip</div>
    </div>
  );
}
