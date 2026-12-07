"use client";
// "Order of the Day": a spring garden timeline. Each moment is marked by a watercolour bloom on a fine sage vine and wears
// one of the motif pastels; it flies in from its own side as it scrolls into view, and the vine fills as you read,
// opening each bloom it reaches. Phones: line on the left;
// desktop: line in the middle with the moments alternating either side.
import { useEffect, useRef, useState } from "react";
import { IconPin } from "./Icons";
import SectionButterflies from "./SectionButterflies";

// a bloom for each moment (public/decoration/flowers), in turn
const BLOOMS = [5, 9, 2, 12, 7, 14, 3, 11];

type Activity = { name: string; text?: string };
type Item = { time: string; label: string; place?: string; note?: string; icon?: string; activities?: Activity[] };

export default function Timeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const [lit, setLit] = useState(-1); // index of the last moment the line has reached
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    const lis = [...ol.querySelectorAll<HTMLLIElement>(":scope > li")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(new Set(lis.map((_, i) => i))); setLit(lis.length - 1); setProgress(1);
      return;
    }
    // moments fly in when they come into view, and reset once fully off screen so they fly in again next time
    const io = new IntersectionObserver((entries) => {
      const add: number[] = [], drop: number[] = [];
      entries.forEach((e) => {
        const i = Number((e.target as HTMLElement).dataset.i);
        if (e.intersectionRatio >= 0.25) add.push(i); else if (!e.isIntersecting) drop.push(i);
      });
      if (add.length || drop.length) setSeen((s) => { const n = new Set(s); add.forEach((i) => n.add(i)); drop.forEach((i) => n.delete(i)); return n; });
    }, { rootMargin: "0px 0px -10% 0px", threshold: [0, 0.25] });
    lis.forEach((li) => io.observe(li));

    // the line follows the reader: it is filled down to 60% of the screen height
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const mark = window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, (mark - r.top) / r.height)));
      let last = -1;
      lis.forEach((li, i) => { const b = li.getBoundingClientRect(); if (b.top + b.height * 0.35 < mark) last = i; });
      setLit(last);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [items.length]);

  return (
    <div className="tl2">
      {/* butterflies that flutter in and settle on the blooms and cards (tap one to send it off) */}
      <SectionButterflies id="timeline" perch=".tl-bloom, .tl2-card" count={3} />
      <span className="tl2-line" aria-hidden><span className="tl2-fill" style={{ transform: `scaleY(${progress})` }} /></span>
      <ol ref={ref} className="tl2-list">
      {items.map((s, i) => {
        return (
          <li key={s.label + i} data-i={i} className={`tl2-item ${i % 2 ? "is-r" : "is-l"} ${seen.has(i) ? "on" : ""} ${i <= lit ? "lit" : ""} tone-${i % 5}`}>
            <span className="tl2-badge tl-bloom" aria-hidden>
              <img src={`/decoration/flowers/f${BLOOMS[i % BLOOMS.length]}.webp`} alt="" loading="lazy" decoding="async" />
            </span>
            <div className="tl2-card">
              <span className="tl2-time">{s.time}</span>
              <span className="tl2-label">{s.label}</span>
              {s.place && <span className="tl2-place"><IconPin aria-hidden />{s.place}</span>}
              {s.note && <span className="tl2-note">{s.note}</span>}
              {s.activities && s.activities.length > 0 && (
                <ul className="tl2-acts">
                  {s.activities.map((a, k) => (
                    <li key={a.name + k} className={`tl2-act tone-${(k + 1) % 5}`}>
                      <span className="tl2-act-dot" aria-hidden />
                      <span><b>{a.name}</b>{a.text && <small>{a.text}</small>}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
