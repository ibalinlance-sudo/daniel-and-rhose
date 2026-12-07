"use client";
import { useEffect, useRef, useState } from "react";
import { ButterflyArt } from "./ButterflyArt";
import type { FreeButterfly } from "./EnvButterflies";

// The butterflies that came out of the envelope, living on over the whole site:
//  · fly: an erratic butterfly zigzag, wandering a little, then choosing somewhere to land
//  · land on something real on screen (the card, a photo, a title), slowing down as they arrive
//  · rest there — wings opening and closing slowly, shuffling round now and then — and STAY,
//    until someone taps or clicks it; then it darts away, wanders, and settles somewhere else
// They keep their distance: in the air they steer apart, and none lands near another.
// The only other time they leave is when the invitation opens ("View Invitation"), since the card they sit on goes.
// Positions are kept in page coordinates, so a resting butterfly stays on the page as you scroll.
// Off for reduced motion.

type B = {
  id: number; x: number; y: number; vx: number; vy: number; heading: number; scale: number; size: number; flap: number;
  mode: "fly" | "rest"; tx: number; ty: number; land: boolean; until: number; restHeading: number;
  seed: number; speed: number; startled: number; hops: number; kind: number;
};

// what a butterfly may land on (whatever of these is on screen). Never buttons a guest needs to tap (View Invitation,
// the FAQ questions): a butterfly on top would take that tap.
const PERCH = [".env-card", ".env-pocket", ".cl", ".intro-names", "main img", ".title", ".sb-strip", ".footer-seal", "h2"].join(",");
const SPACE = 78; // px kept between butterflies (resting spots and in the air), at size 1

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const angDiff = (a: number, b: number) => ((b - a + 540) % 360) - 180;

export default function ButterflyGarden() {
  const [list, setList] = useState<number[]>([]);
  const bs = useRef<B[]>([]);
  const els = useRef(new Map<number, HTMLSpanElement>());
  const nextId = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // is this spot (page coords) clear of every other butterfly — where it rests or is about to land?
    const clear = (b: B, x: number, y: number) => bs.current.every((o) => {
      if (o === b) return true;
      const gap = SPACE * (o.size + b.size) / 2;
      const ox = o.mode === "rest" || o.land ? o.tx : o.x, oy = o.mode === "rest" || o.land ? o.ty : o.y;
      return Math.hypot(ox - x, oy - y) > gap;
    });

    // somewhere to go: a free spot on something visible to land on, or a point in the air to wander through
    const pickTarget = (b: B, now: number, landChance: number) => {
      const W = window.innerWidth, H = window.innerHeight, sy = window.scrollY;
      if (Math.random() < landChance) {
        const spots = Array.from(document.querySelectorAll<HTMLElement>(PERCH)).map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 50 && r.height > 30 && r.bottom > 80 && r.top < H - 40 && r.right > 20 && r.left < W - 20);
        for (let k = 0; k < 24 && spots.length; k++) {
          const r = spots[Math.floor(Math.random() * spots.length)];
          const onEdge = Math.random() < 0.4; // perch along the top edge, or somewhere on its face
          const x = Math.min(W - 24, Math.max(24, rnd(r.left + r.width * 0.12, r.right - r.width * 0.12)));
          const y = Math.min(H - 30, Math.max(80, onEdge ? r.top + 4 : rnd(r.top + r.height * 0.15, r.bottom - r.height * 0.15)));
          if (!clear(b, x, y + sy)) continue;
          b.tx = x; b.ty = y + sy; b.land = true;
          b.until = now + 12000; // if it somehow can't get there, choose again
          return;
        }
      }
      // wander through the open air for a moment (then it looks for somewhere to land)
      b.tx = rnd(30, W - 30); b.ty = sy + rnd(90, H - 60);
      b.land = false;
      b.until = now + rnd(1800, 3800);
    };

    const takeOff = (b: B, now: number, from?: { x: number; y: number }) => {
      b.mode = "fly";
      const away = from ? Math.atan2(b.y - from.y, b.x - from.x) : rnd(-Math.PI * 0.85, -Math.PI * 0.15); // mostly upward
      const burst = from ? 280 : 150;
      b.vx = Math.cos(away) * burst; b.vy = Math.sin(away) * burst;
      b.startled = from ? now + 900 : 0;
      b.hops = 0;
      pickTarget(b, now, 0); // a short flutter first, then it chooses where to settle
      b.until = now + rnd(1200, 2600);
      els.current.get(b.id)?.classList.remove("is-resting");
    };

    const onFree = (e: Event) => {
      const d = (e as CustomEvent<FreeButterfly>).detail;
      const id = nextId.current++;
      const now = performance.now();
      const b: B = {
        id, x: d.x, y: d.y, vx: d.vx, vy: d.vy, heading: d.heading, scale: d.scale, size: d.size, flap: d.flap, kind: d.kind ?? id,
        mode: "fly", tx: 0, ty: 0, land: false, until: 0, restHeading: 0,
        seed: Math.random() * 100, speed: rnd(80, 125) * (0.8 + d.size * 0.25), startled: 0, hops: 0,
      };
      pickTarget(b, now, 0); // first a little wander in the open air
      b.until = now + rnd(2000, 3400);
      bs.current.push(b);
      setList((l) => [...l, id]);
    };

    // the invitation opening up: the card goes, so everyone resting on it takes off and settles in the site
    const scatter = () => { const now = performance.now(); bs.current.forEach((b) => b.mode === "rest" && takeOff(b, now)); };

    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = now / 1000, sy = window.scrollY, H = window.innerHeight, W = window.innerWidth;
      for (const b of bs.current) {
        const el = els.current.get(b.id);
        if (!el) continue;
        if (b.mode === "fly") {
          const dx = b.tx - b.x, dy = b.ty - b.y, dist = Math.hypot(dx, dy) || 1;
          const near = b.land ? Math.min(1, dist / 120) : 1;
          const startled = now < b.startled ? 1.8 : 1;
          const speed = b.speed * startled * (b.land ? 0.3 + 0.7 * near : 1);
          // butterfly flight: never a straight line — the course swings side to side and jinks now and then
          const wobble = (Math.sin(s * 1.3 + b.seed) * 0.8 + Math.sin(s * 3.7 + b.seed * 2) * 0.45 + Math.sin(s * 7.9 + b.seed) * 0.2) * near;
          const a = Math.atan2(dy, dx) + wobble;
          let wx = Math.cos(a) * speed, wy = Math.sin(a) * speed;
          // keep apart: veer away from any butterfly too close (resting or flying)
          for (const o of bs.current) {
            if (o === b) continue;
            const ex = b.x - o.x, ey = b.y - o.y, d = Math.hypot(ex, ey) || 1, gap = SPACE * (o.size + b.size) / 2;
            if (d < gap) { const push = (1 - d / gap) * 220 * near; wx += (ex / d) * push; wy += (ey / d) * push; }
          }
          const steer = Math.min(1, dt * (b.land && dist < 60 ? 6 : 2.4));
          b.vx += (wx - b.vx) * steer;
          b.vy += (wy - b.vy) * steer;
          b.x += b.vx * dt; b.y += b.vy * dt;
          const want = Math.atan2(b.vy, b.vx) * 180 / Math.PI + 90;
          b.heading += angDiff(b.heading, want) * Math.min(1, dt * 7);
          b.scale += (b.size * (1 + Math.sin(s * 0.6 + b.seed) * 0.1) - b.scale) * Math.min(1, dt * 1.5); // nearer and farther
          if (b.land && dist < 5) {
            // touch down: settle head-up-ish, wings slowing to a rest — and stay
            b.mode = "rest"; b.x = b.tx; b.y = b.ty; b.vx = b.vy = 0;
            b.restHeading = b.heading + angDiff(b.heading, rnd(-35, 35));
            el.classList.add("is-resting");
          } else if (b.land && !clear(b, b.tx, b.ty)) {
            pickTarget(b, now, 1); // someone else took that spot first
          } else if (!b.land && (dist < 30 || now > b.until)) {
            b.hops++;
            pickTarget(b, now, b.hops >= 2 ? 1 : 0.7); // after a wander or two it always goes to land
          } else if (now > b.until) {
            pickTarget(b, now, 1);
          }
          if (b.x < -120 || b.x > W + 120) pickTarget(b, now, 1); // never lost off the side
        } else {
          // resting: now and then it shuffles round a little
          b.heading += angDiff(b.heading, b.restHeading + Math.sin(s * 0.4 + b.seed) * 5) * Math.min(1, dt * 3);
          if (Math.random() < dt * 0.06) b.restHeading += rnd(-20, 20);
        }
        const bob = b.mode === "fly" ? Math.sin(s * Math.PI * 2 / b.flap) * 2 : 0;
        const vy = b.y - sy + bob;
        if (vy < -120 || vy > H + 120) { el.style.visibility = "hidden"; continue; }
        el.style.visibility = "";
        el.style.transform = `translate(${b.x.toFixed(1)}px, ${vy.toFixed(1)}px) rotate(${b.heading.toFixed(1)}deg) scale(${b.scale.toFixed(3)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // tapping / clicking a butterfly sends it off (one listener serves them all)
    const onDown = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest?.(".garden-fly") as HTMLElement | null;
      if (!t) return;
      const b = bs.current.find((x) => String(x.id) === t.dataset.id);
      if (!b) return;
      e.preventDefault();
      takeOff(b, performance.now(), { x: e.clientX, y: e.clientY + window.scrollY });
    };

    // visitors: now and then a new butterfly flutters in from a side of the screen and joins the others, with the same
    // wandering, landing and resting. Only while the page is on screen, and only up to a few at a time.
    const MAX = window.innerWidth < 760 ? 6 : 9;
    let visit: ReturnType<typeof setTimeout>;
    const visitor = () => {
      if (document.visibilityState === "visible" && bs.current.length < MAX) {
        const W = window.innerWidth, H = window.innerHeight, fromLeft = Math.random() < 0.5;
        const y = window.scrollY + rnd(H * 0.15, H * 0.7), size = rnd(0.55, 0.95);
        const vx = (fromLeft ? 1 : -1) * rnd(60, 90), vy = rnd(-30, 10);
        onFree(new CustomEvent<FreeButterfly>("butterfly:free", { detail: {
          x: fromLeft ? -40 : W + 40, y, vx, vy, heading: Math.atan2(vy, vx) * 180 / Math.PI + 90,
          scale: size, size, flap: rnd(0.12, 0.17), kind: Math.floor(Math.random() * 100),
        } }));
      }
      visit = setTimeout(visitor, rnd(18000, 32000));
    };
    visit = setTimeout(visitor, rnd(9000, 14000));

    window.addEventListener("butterfly:free", onFree);
    window.addEventListener("butterflies:scatter", scatter);
    window.addEventListener("pointerdown", onDown);
    return () => {
      clearTimeout(visit);
      cancelAnimationFrame(raf);
      window.removeEventListener("butterfly:free", onFree);
      window.removeEventListener("butterflies:scatter", scatter);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  if (!list.length) return null;
  return (
    <div className="garden" aria-hidden>
      {list.map((id) => {
        const b = bs.current.find((x) => x.id === id);
        return (
          <span key={id} data-id={id} className="garden-fly bfly"
            ref={(el) => { if (el) els.current.set(id, el); else els.current.delete(id); }}
            style={{ transform: b ? `translate(${b.x}px, ${b.y - (typeof window === "undefined" ? 0 : window.scrollY)}px) rotate(${b.heading}deg) scale(${b.scale})` : undefined,
              "--flap": `${b?.flap ?? 0.16}s`, "--flap-delay": `${-(id % 5) * 0.05}s`, "--rest-delay": `${-(id % 5) * 0.7}s` } as React.CSSProperties}>
            <ButterflyArt id={`g${id}`} kind={b?.kind ?? id} />
          </span>
        );
      })}
    </div>
  );
}
