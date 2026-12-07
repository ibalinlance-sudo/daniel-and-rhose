"use client";
import { useEffect, useRef, useState } from "react";
import { ButterflyArt } from "./ButterflyArt";

// A few butterflies that live in one section, with the same behaviour as the hero's garden (ButterflyGarden.tsx):
//  · when the section first scrolls into view they flutter in from the side of the screen, one after another
//  · fly: an erratic zigzag, wandering a little, then choosing something in the section to land on (`perch`)
//  · rest there — wings opening and closing slowly, shuffling round now and then — and STAY (following it if it moves),
//    until someone taps or clicks one; then it darts away, wanders, and settles somewhere else in the section
// They keep their distance from each other. Positions are relative to the section (the parent element), so they scroll
// with it. The loop only runs while the section is on screen. Off for reduced motion.

type B = {
  x: number; y: number; vx: number; vy: number; heading: number; scale: number; size: number; flap: number;
  mode: "wait" | "fly" | "rest"; tx: number; ty: number; land: boolean; until: number; restHeading: number;
  perch: HTMLElement | null; fx: number; fy: number; edge: boolean;
  seed: number; speed: number; startled: number; hops: number;
};

const SPACE = 70; // px kept between butterflies, at size 1
const SIZES = [0.9, 0.7, 0.8, 0.62, 0.95];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const angDiff = (a: number, b: number) => ((b - a + 540) % 360) - 180;
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function SectionButterflies({ id, perch, count = 3, className = "" }: {
  id: string;        // unique per section (gradient ids, species)
  perch: string;     // selector, inside the section, of what they may land on (never small buttons a guest must tap)
  count?: number;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const [on, setOn] = useState(false); // rendered only in the browser, and not for reduced motion
  const base = hash(id);

  useEffect(() => { setOn(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    const w = wrap.current, host = w?.parentElement;
    if (!on || !w || !host) return;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";

    const bs: B[] = Array.from({ length: count }, (_, i) => ({
      x: 0, y: 0, vx: 0, vy: 0, heading: 0, scale: SIZES[(base + i) % SIZES.length], size: SIZES[(base + i) % SIZES.length],
      flap: rnd(0.12, 0.17), mode: "wait", tx: 0, ty: 0, land: false, until: 0, restHeading: 0,
      perch: null, fx: 0.5, fy: 0, edge: false, seed: Math.random() * 100, speed: rnd(80, 120), startled: 0, hops: 0,
    }));

    // the part of the section on screen, in section coordinates (x spans the whole screen, so they can roam past a narrow host)
    let hr = host.getBoundingClientRect();
    const view = () => {
      const W = window.innerWidth, H = window.innerHeight;
      let top = Math.max(0, -hr.top), bottom = Math.min(hr.height, H - hr.top);
      if (bottom - top < 140) { top = 0; bottom = hr.height; }
      return { left: -hr.left, right: W - hr.left, top, bottom };
    };

    const clear = (b: B, x: number, y: number) => bs.every((o) => {
      if (o === b || o.mode === "wait") return true;
      const ox = o.mode === "rest" || o.land ? o.tx : o.x, oy = o.mode === "rest" || o.land ? o.ty : o.y;
      return Math.hypot(ox - x, oy - y) > SPACE * (o.size + b.size) / 2;
    });

    // where the chosen spot on its perch is right now (the perch may have moved: reveal animations, layout)
    const perchSpot = (b: B) => {
      const r = b.perch!.getBoundingClientRect();
      if (!b.perch!.isConnected || r.width < 4) return null;
      return { x: r.left - hr.left + r.width * b.fx, y: r.top - hr.top + (b.edge ? 3 : r.height * b.fy) };
    };

    const pickTarget = (b: B, now: number, landChance: number) => {
      const v = view(), H = window.innerHeight, W = window.innerWidth;
      if (Math.random() < landChance) {
        const spots = Array.from(host.querySelectorAll<HTMLElement>(perch)).map((el) => ({ el, r: el.getBoundingClientRect() }))
          .filter(({ r }) => r.width > 28 && r.height > 18 && r.bottom > 70 && r.top < H - 40 && r.right > 20 && r.left < W - 20);
        for (let k = 0; k < 20 && spots.length; k++) {
          const { el, r } = spots[Math.floor(Math.random() * spots.length)];
          const pic = el.tagName === "IMG" || el.tagName === "FIGURE" || el.querySelector("img");
          const edge = Math.random() < (pic ? 0.3 : 0.65); // on the top edge (text stays readable) or on its face
          const fx = rnd(0.14, 0.86), fy = rnd(0.2, 0.8);
          const x = r.left - hr.left + r.width * fx, y = r.top - hr.top + (edge ? 3 : r.height * fy);
          if (!clear(b, x, y)) continue;
          Object.assign(b, { perch: el, fx, fy, edge, tx: x, ty: y, land: true, until: now + 12000 });
          return;
        }
      }
      b.perch = null; b.land = false;
      b.tx = rnd(v.left + 30, v.right - 30); b.ty = rnd(v.top + 50, v.bottom - 50);
      b.until = now + rnd(1800, 3800);
    };

    const takeOff = (b: B, now: number, from?: { x: number; y: number }) => {
      b.mode = "fly";
      const away = from ? Math.atan2(b.y - from.y, b.x - from.x) : rnd(-Math.PI * 0.85, -Math.PI * 0.15);
      const burst = from ? 280 : 150;
      b.vx = Math.cos(away) * burst; b.vy = Math.sin(away) * burst;
      b.startled = from ? now + 900 : 0;
      b.hops = 0;
      pickTarget(b, now, 0);
      b.until = now + rnd(1200, 2600);
      els.current[bs.indexOf(b)]?.classList.remove("is-resting");
    };

    // in from the side of the screen, at about the middle of what is on screen
    const enter = (b: B, now: number) => {
      const v = view(), fromLeft = Math.random() < 0.5;
      b.x = fromLeft ? v.left - 40 : v.right + 40;
      b.y = rnd(v.top + (v.bottom - v.top) * 0.2, v.top + (v.bottom - v.top) * 0.65);
      b.vx = (fromLeft ? 1 : -1) * rnd(60, 90); b.vy = rnd(-30, 10);
      b.heading = Math.atan2(b.vy, b.vx) * 180 / Math.PI + 90;
      b.mode = "fly";
      pickTarget(b, now, 0);
      b.until = now + rnd(2000, 3400);
      const el = els.current[bs.indexOf(b)];
      if (el) el.style.visibility = "";
    };

    let raf = 0, last = performance.now(), running = false, launched = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      hr = host.getBoundingClientRect();
      const s = now / 1000, v = view();
      bs.forEach((b, i) => {
        const el = els.current[i];
        if (!el || b.mode === "wait") return;
        if (b.land) {
          const p = perchSpot(b);
          if (p) { b.tx = p.x; b.ty = p.y; } else if (b.mode === "rest") takeOff(b, now); else pickTarget(b, now, 1);
        }
        if (b.mode === "fly") {
          const dx = b.tx - b.x, dy = b.ty - b.y, dist = Math.hypot(dx, dy) || 1;
          const near = b.land ? Math.min(1, dist / 120) : 1;
          const speed = b.speed * (now < b.startled ? 1.8 : 1) * (b.land ? 0.3 + 0.7 * near : 1);
          // never a straight line: the course swings side to side and jinks now and then
          const wobble = (Math.sin(s * 1.3 + b.seed) * 0.8 + Math.sin(s * 3.7 + b.seed * 2) * 0.45 + Math.sin(s * 7.9 + b.seed) * 0.2) * near;
          const a = Math.atan2(dy, dx) + wobble;
          let wx = Math.cos(a) * speed, wy = Math.sin(a) * speed;
          for (const o of bs) {
            if (o === b || o.mode === "wait") continue;
            const ex = b.x - o.x, ey = b.y - o.y, d = Math.hypot(ex, ey) || 1, gap = SPACE * (o.size + b.size) / 2;
            if (d < gap) { const push = (1 - d / gap) * 220 * near; wx += (ex / d) * push; wy += (ey / d) * push; }
          }
          const steer = Math.min(1, dt * (b.land && dist < 60 ? 6 : 2.4));
          b.vx += (wx - b.vx) * steer; b.vy += (wy - b.vy) * steer;
          b.x += b.vx * dt; b.y += b.vy * dt;
          b.heading += angDiff(b.heading, Math.atan2(b.vy, b.vx) * 180 / Math.PI + 90) * Math.min(1, dt * 7);
          b.scale += (b.size * (1 + Math.sin(s * 0.6 + b.seed) * 0.1) - b.scale) * Math.min(1, dt * 1.5);
          if (b.land && dist < 5) {
            b.mode = "rest"; b.vx = b.vy = 0;
            b.restHeading = b.heading + angDiff(b.heading, rnd(-35, 35));
            el.classList.add("is-resting");
          } else if (b.land && !clear(b, b.tx, b.ty)) {
            pickTarget(b, now, 1);
          } else if (!b.land && (dist < 30 || now > b.until)) {
            b.hops++;
            pickTarget(b, now, b.hops >= 2 ? 1 : 0.7);
          } else if (now > b.until) {
            pickTarget(b, now, 1);
          }
          if (b.x < v.left - 160 || b.x > v.right + 160) pickTarget(b, now, 1);
        } else {
          b.x = b.tx; b.y = b.ty; // sits on its perch, moving with it
          b.heading += angDiff(b.heading, b.restHeading + Math.sin(s * 0.4 + b.seed) * 5) * Math.min(1, dt * 3);
          if (Math.random() < dt * 0.06) b.restHeading += rnd(-20, 20);
        }
        const bob = b.mode === "fly" ? Math.sin(s * Math.PI * 2 / b.flap) * 2 : 0;
        el.style.transform = `translate(${b.x.toFixed(1)}px, ${(b.y + bob).toFixed(1)}px) rotate(${b.heading.toFixed(1)}deg) scale(${b.scale.toFixed(3)})`;
      });
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true; w.classList.remove("is-idle");
      last = performance.now();
      raf = requestAnimationFrame(tick);
      if (!launched) {
        launched = true;
        bs.forEach((b, i) => timers.push(setTimeout(() => enter(b, performance.now()), 300 + i * rnd(700, 1200))));
      }
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); w.classList.add("is-idle"); };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "0px 0px -18% 0px" });
    io.observe(host);

    // tapping / clicking one sends it off
    const onDown = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest?.(".sg-fly") as HTMLElement | null;
      if (!t) return;
      const b = bs[Number(t.dataset.i)];
      if (!b || b.mode === "wait") return;
      e.preventDefault();
      hr = host.getBoundingClientRect();
      takeOff(b, performance.now(), { x: e.clientX - hr.left, y: e.clientY - hr.top });
    };
    w.addEventListener("pointerdown", onDown);

    return () => {
      io.disconnect(); stop(); timers.forEach(clearTimeout);
      w.removeEventListener("pointerdown", onDown);
    };
  }, [on, perch, count, base]);

  if (!on) return null;
  return (
    <div ref={wrap} className={`sgarden is-idle ${className}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} data-i={i} ref={(el) => { els.current[i] = el; }} className="sg-fly garden-fly bfly"
          style={{ visibility: "hidden", "--flap": `${0.13 + ((base + i) % 4) * 0.012}s`, "--flap-delay": `${-i * 0.05}s`, "--rest-delay": `${-i * 0.9}s` } as React.CSSProperties}>
          <ButterflyArt id={`sg-${id}-${i}`} kind={base + i * 3} />
        </span>
      ))}
    </div>
  );
}
