// Faint "ghost" flowers scattered at random over a section (public/decoration/flowers f1…f14): different blooms,
// sizes, angles and softness, each drifting slowly. They keep mostly to the sides so the words stay clear, and are
// so light that they read as a watermark. Random but seeded by the section's name, so the server and the browser
// draw the same layout and it never jumps. Purely decorative: clicks pass straight through.

const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0), 2166136261);

function seeded(seed: number) {
  let t = seed || 1;
  return () => { t = (t + 0x6d2b79f5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}

export default function GhostFlowers({ seed, count = 9, dark = false, className = "" }: { seed: string; count?: number; dark?: boolean; className?: string }) {
  const rnd = seeded(hash(seed));
  const flowers = Array.from({ length: count }, (_, i) => {
    // alternate sides; most sit in the outer 22% of the width, a few drift further in
    const side = i % 2 ? 1 : 0;
    const inward = rnd() < 0.25 ? rnd() * 18 : 0;
    const x = side ? 100 - (rnd() * 22 + inward) : rnd() * 22 + inward;
    return {
      n: 1 + Math.floor(rnd() * 14),
      x, y: 4 + ((i + rnd()) / count) * 92,
      size: Math.round(70 + rnd() * 150),
      op: (dark ? 0.12 : 0.1) + rnd() * 0.12,
      blur: rnd() < 0.4 ? +(rnd() * 2.5).toFixed(1) : 0,
      rot: Math.round(rnd() * 360),
      dur: Math.round(14 + rnd() * 14), delay: -Math.round(rnd() * 20),
      dx: Math.round((rnd() - 0.5) * 40), dy: Math.round((rnd() - 0.5) * 50),
    };
  });
  return (
    <div className={`ghost-flowers ${dark ? "ghost-dark" : ""} ${className}`} aria-hidden>
      {flowers.map((f, i) => (
        <span key={i} className="ghost" style={{
          left: `${f.x.toFixed(1)}%`, top: `${f.y.toFixed(1)}%`,
          ["--gs" as string]: `clamp(${Math.round(f.size * 0.55)}px, ${(f.size / 11).toFixed(1)}vw, ${f.size}px)`,
          ["--go" as string]: f.op.toFixed(2), ["--gb" as string]: `${f.blur}px`, ["--gr" as string]: `${f.rot}deg`,
          ["--gd" as string]: `${f.dur}s`, ["--gdl" as string]: `${f.delay}s`, ["--gx" as string]: `${f.dx}px`, ["--gy" as string]: `${f.dy}px`,
        }}>
          <img src={`/decoration/flowers/f${f.n}.webp`} alt="" loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  );
}
