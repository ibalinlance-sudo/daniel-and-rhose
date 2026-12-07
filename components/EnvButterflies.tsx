"use client";
import { useEffect, useRef } from "react";
import { ButterflyArt } from "./ButterflyArt";

// Little spring butterflies (a different kind each, components/ButterflyArt.tsx) that climb out of the envelope once the flap is open.
// Each one starts hidden inside the envelope (between the card and the front pocket, globals.css .env-fly) and is
// moved in front of everything once it clears the top edge. When it is out, it is handed to the garden
// (ButterflyGarden, a "butterfly:free" event), where it lives on its own: wanders, lands, rests, flies off when touched.
// Off for reduced motion.

// [start x (fraction of the envelope's width), size, delay ms, flap s, climb ms, heads right?]
const FLIGHTS: [number, number, number, number, number, boolean][] = [
  [0.46, 0.85, 0, 0.16, 1900, false],
  [0.56, 0.62, 380, 0.13, 1700, true],
  [0.38, 0.74, 760, 0.145, 1600, false],
  [0.62, 0.95, 1100, 0.17, 1800, true],
  [0.5, 0.55, 1500, 0.12, 1500, true],
  [0.42, 0.6, 1800, 0.12, 1600, false],
];
const START_MS = 2300; // the flap is almost fully open by now (flapOpen: 0.75–2.85s)

const bez = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};
const bezD = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return 3 * u * u * (b - a) + 6 * u * t * (c - b) + 3 * t * t * (d - c);
};

export type FreeButterfly = { x: number; y: number; vx: number; vy: number; heading: number; scale: number; size: number; flap: number; kind: number };

export default function EnvButterflies({ fire, envRef }: { fire: boolean; envRef: React.RefObject<HTMLElement | null> }) {
  const flies = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const env = envRef.current;
    if (!fire || !env || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const W = env.offsetWidth, H = env.offsetHeight;

    // from deep in the pocket, straight up out of the opening, curving a little to one side
    const paths = FLIGHTS.map(([fx, , , , , right], i) => {
      const side = right ? 1 : -1, x0 = fx * W;
      return {
        x: [x0, x0 + side * W * 0.03, x0 + side * W * (0.12 + i * 0.03), x0 + side * W * (0.2 + i * 0.04)],
        y: [H * 0.78, -H * 0.1, -H * 0.35, -H * (0.45 + (i % 3) * 0.12)],
      };
    });

    const freed = FLIGHTS.map(() => false);
    let raf = 0;
    const t0 = performance.now() + START_MS;
    const tick = (now: number) => {
      let alive = false;
      FLIGHTS.forEach(([, size, delay, flap, dur], i) => {
        const el = flies.current[i];
        if (!el || freed[i]) return;
        alive = true;
        const t = (now - t0 - delay) / dur;
        if (t < 0) return;
        const p = paths[i];
        const e = Math.min(1, t);
        const ee = 1 - Math.pow(1 - e, 2); // quick out of the envelope, easing as it clears it
        const s = now / 1000;
        const weave = Math.sin(s * 9 + i * 1.7) * 4 * e;
        const x = bez(p.x[0], p.x[1], p.x[2], p.x[3], ee) + weave;
        const y = bez(p.y[0], p.y[1], p.y[2], p.y[3], ee) + Math.sin(s * Math.PI * 2 / flap) * 1.6;
        const dx = bezD(p.x[0], p.x[1], p.x[2], p.x[3], ee), dy = bezD(p.y[0], p.y[1], p.y[2], p.y[3], ee);
        const heading = Math.atan2(dy, dx) * 180 / Math.PI + 90;
        const scale = size * (0.6 + 0.4 * ee);
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${heading.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = "1";
        el.classList.toggle("is-out", y < -4);
        if (t >= 1) {
          // hand it to the garden at exactly where it is on screen, flying on in the same direction
          freed[i] = true;
          const r = el.getBoundingClientRect();
          const k = env.getBoundingClientRect().width / W; // the envelope may be scaled to fit the screen
          const speed = 70;
          const len = Math.hypot(dx, dy) || 1;
          const detail: FreeButterfly = {
            x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY,
            vx: (dx / len) * speed, vy: (dy / len) * speed, heading, scale: scale * k, size, flap, kind: i,
          };
          window.dispatchEvent(new CustomEvent("butterfly:free", { detail }));
          el.style.opacity = "0";
          el.style.visibility = "hidden";
        }
      });
      if (alive) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fire, envRef]);

  return (
    <>
      {FLIGHTS.map(([, , , flap], i) => (
        <span key={i} ref={(el) => { flies.current[i] = el; }} className="env-fly bfly" aria-hidden
          style={{ "--flap": `${flap}s`, "--flap-delay": `${-i * 0.05}s` } as React.CSSProperties}>
          <ButterflyArt id={`e${i}`} kind={i} />
        </span>
      ))}
    </>
  );
}
