// Small spring butterflies, shared by the envelope (EnvButterflies) and the garden (ButterflyGarden).
// Each `kind` is a different species in the wedding's pastels, drawn after real ones: veins fanning out from the body,
// a dusky base, a darker margin with pale fringe dots, and a fine white fringe along the edge.
// Wings flap in 3D through CSS (globals.css / spring.css .bfly); --flap sets the wingbeat.

type Kind = {
  name: string;
  base: string; mid: string; edge: string; // wing colour from the body outwards
  margin: string; marginOpacity: number;   // band along the outer edge
  vein: string; spot: string; spotOpacity: number;
  dots: string;                            // pale dots in the margin
  tip?: string;                            // coloured forewing tip (orange-tip)
  pointed?: boolean;                       // hooked forewing tip (brimstone)
  tail?: boolean;                          // short hindwing tail (swallowtail)
  glass?: boolean;                         // see-through wings (glasswing)
  body: string;
};

const KINDS: Kind[] = [
  // blush swallowtail: pale pink, rosy base, charcoal margin with pink dots, little tails
  { name: "blush", base: "#c76f8a", mid: "#f3c2cf", edge: "#fde7ed", margin: "#5c4250", marginOpacity: 0.75, vein: "#7d4c5d", spot: "#e2849f", spotOpacity: 0.8, dots: "#ffd6e0", tail: true, body: "#4a3440" },
  // common blue: violet-blue upperside, thin dark border, white fringe
  { name: "blue", base: "#5a6fc4", mid: "#8fa7e6", edge: "#c3d3f5", margin: "#3b4068", marginOpacity: 0.55, vein: "#3d4a86", spot: "#2f3870", spotOpacity: 0.25, dots: "#eef3ff", body: "#2f3450" },
  // brimstone: butter yellow, hooked wing tips, a small orange spot on each wing
  { name: "lemon", base: "#d9b640", mid: "#f6e08b", edge: "#fbf1c4", margin: "#b99a3a", marginOpacity: 0.18, vein: "#a88a30", spot: "#e48b3a", spotOpacity: 0.8, dots: "#fffbe8", pointed: true, body: "#5c5030" },
  // orange-tip: white wings, bright orange tips, grey-veined base
  { name: "orangetip", base: "#c9c8c0", mid: "#fbfaf5", edge: "#ffffff", margin: "#6d6a62", marginOpacity: 0.35, vein: "#8f8c82", spot: "#3e3d3a", spotOpacity: 0.7, dots: "#ffffff", tip: "#f08a3c", body: "#3e3d3a" },
  // lilac: soft lavender with a darker violet margin and white dots
  { name: "lilac", base: "#8e72c4", mid: "#c9b8e6", edge: "#ece4f8", margin: "#4f3f72", marginOpacity: 0.6, vein: "#5d4a86", spot: "#7a5fb2", spotOpacity: 0.5, dots: "#f7f2ff", body: "#3a2f50" },
  // morpho: shimmering sky blue that deepens to a black border, white spots along the edge
  { name: "morpho", base: "#2f5fb8", mid: "#6fa6ec", edge: "#b8d6f7", margin: "#16213d", marginOpacity: 0.85, vein: "#1f3a78", spot: "#16213d", spotOpacity: 0.15, dots: "#ffffff", body: "#1c2238" },
  // rose glasswing: see-through wings with a rosy flush and dark veined edges
  { name: "glass", base: "#d98aa3", mid: "#f6dde5", edge: "#fff6f9", margin: "#4b3540", marginOpacity: 0.7, vein: "#5a4050", spot: "#c9708c", spotOpacity: 0.5, dots: "#fff", glass: true, body: "#3b2c34" },
  // peach: apricot wings with dark spots and a scalloped dark margin
  { name: "peach", base: "#d98a5f", mid: "#f6bf98", edge: "#fde2cc", margin: "#5a3d2e", marginOpacity: 0.7, vein: "#8a5a3e", spot: "#4d3326", spotOpacity: 0.75, dots: "#ffe9d8", body: "#4a3428" },
];

export function ButterflyArt({ id, kind = 0 }: { id: string; kind?: number }) {
  const k = KINDS[((kind % KINDS.length) + KINDS.length) % KINDS.length];
  return (
    <span className={`bf bf-${k.name}`}>
      <span className="bf-wing bf-l"><Wing id={`l${id}`} k={k} /></span>
      <span className="bf-wing bf-r"><Wing id={`r${id}`} k={k} /></span>
      <Body id={id} k={k} />
    </span>
  );
}

// one wing (the left one; the right is the same, mirrored in CSS): forewing + hindwing, body edge at x=100
function Wing({ id, k }: { id: string; k: Kind }) {
  const fore = k.pointed
    ? "M100 47 C 84 26, 58 8, 22 3 C 14 2, 8 4, 10 10 C 6 22, 14 40, 32 50 C 52 58, 80 58, 100 55 Z"
    : "M100 47 C 82 24, 54 5, 18 3 C 7 3, 2 10, 5 21 C 10 37, 28 50, 50 54 C 68 57, 86 57, 100 55 Z";
  const hind = k.tail
    ? "M100 56 C 78 56, 52 62, 38 76 C 28 86, 30 98, 40 101 L 36 110 L 46 103 C 56 104, 66 96, 74 88 C 84 80, 94 70, 100 63 Z"
    : "M100 56 C 78 56, 50 62, 36 76 C 24 88, 28 104, 44 104 C 56 104, 66 96, 74 88 C 84 80, 94 70, 100 63 Z";
  const g = `bfg-${id}`, clipF = `bff-${id}`, clipH = `bfh-${id}`;
  return (
    <svg viewBox="0 0 100 112" aria-hidden>
      <defs>
        {/* colour from a dusky base by the body to the pale outer wing */}
        <radialGradient id={g} cx="100" cy="55" r="98" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={k.base} />
          <stop offset=".28" stopColor={k.base} stopOpacity=".85" />
          <stop offset=".5" stopColor={k.mid} />
          <stop offset=".86" stopColor={k.edge} />
          <stop offset="1" stopColor={k.mid} />
        </radialGradient>
        {/* light catching the scales: a soft diagonal sheen */}
        <linearGradient id={`${g}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </linearGradient>
        {/* wing scales: fine, slightly uneven grain catching the light */}
        <filter id={`${g}-t`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="2.2 .9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 -.18" />
        </filter>
        <clipPath id={clipF}><path d={fore} /></clipPath>
        <clipPath id={clipH}><path d={hind} /></clipPath>
      </defs>

      {/* hindwing (behind the forewing) */}
      <path d={hind} fill={`url(#${g})`} fillOpacity={k.glass ? 0.55 : 0.96} />
      <g clipPath={`url(#${clipH})`}>
        {/* margin band along the outer edge */}
        <path d={hind} fill="none" stroke={k.margin} strokeOpacity={k.marginOpacity} strokeWidth="9" />
        {/* veins */}
        <g fill="none" stroke={k.vein} strokeOpacity=".5" strokeWidth=".55" strokeLinecap="round">
          <path d="M100 58 C 82 60, 60 66, 40 80" /><path d="M100 59 C 84 66, 66 78, 50 98" />
          <path d="M100 60 C 88 70, 76 84, 66 96" /><path d="M100 61 C 92 68, 86 76, 80 84" /><path d="M100 57 C 80 57, 58 62, 42 70" />
        </g>
        <circle cx="56" cy="84" r="3.6" fill={k.spot} fillOpacity={k.spotOpacity * 0.8} />
        <g fill={k.dots} fillOpacity=".9">
          <circle cx="38" cy="96" r="1.3" /><circle cx="48" cy="100" r="1.2" /><circle cx="60" cy="96" r="1.1" /><circle cx="70" cy="90" r="1" /><circle cx="34" cy="84" r="1.1" />
        </g>
        <rect width="100" height="112" filter={`url(#${g}-t)`} opacity=".5" />
        <path d={hind} fill={`url(#${g}-s)`} />
      </g>
      <path d={hind} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth=".8" strokeDasharray=".6 1.4" />
      <path d={hind} fill="none" stroke={k.margin} strokeOpacity=".55" strokeWidth=".5" />

      {/* forewing */}
      <path d={fore} fill={`url(#${g})`} fillOpacity={k.glass ? 0.5 : 0.96} />
      <g clipPath={`url(#${clipF})`}>
        {k.tip && <path d="M2 2 L 46 0 C 40 14, 36 30, 24 46 L 0 40 Z" fill={k.tip} fillOpacity=".92" />}
        <path d={fore} fill="none" stroke={k.margin} strokeOpacity={k.marginOpacity} strokeWidth="9" />
        <g fill="none" stroke={k.vein} strokeOpacity=".5" strokeWidth=".55" strokeLinecap="round">
          <path d="M100 49 C 78 32, 52 16, 22 6" /><path d="M100 50 C 76 38, 46 24, 10 14" /><path d="M100 51 C 76 44, 46 36, 8 28" />
          <path d="M100 52 C 78 50, 52 46, 20 42" /><path d="M100 54 C 80 54, 62 54, 46 53" />
          {/* the cell at the base of the forewing */}
          <path d="M100 50 C 86 44, 72 40, 62 40 C 70 46, 84 50, 100 53" />
        </g>
        {/* discal spot */}
        <ellipse cx="58" cy="34" rx="3.4" ry="2.6" fill={k.spot} fillOpacity={k.spotOpacity} transform="rotate(-24 58 34)" />
        <g fill={k.dots} fillOpacity=".9">
          <circle cx="10" cy="22" r="1.3" /><circle cx="13" cy="13" r="1.2" /><circle cx="20" cy="7" r="1.1" /><circle cx="12" cy="31" r="1.1" /><circle cx="18" cy="39" r="1" />
        </g>
        <rect width="100" height="112" filter={`url(#${g}-t)`} opacity=".5" />
        <path d={fore} fill={`url(#${g}-s)`} />
      </g>
      <path d={fore} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth=".8" strokeDasharray=".6 1.4" />
      <path d={fore} fill="none" stroke={k.margin} strokeOpacity=".55" strokeWidth=".5" />
    </svg>
  );
}

function Body({ id, k }: { id: string; k: Kind }) {
  const g = `bfb-${id}`;
  return (
    <svg className="bf-body" viewBox="0 0 20 110" aria-hidden>
      <defs>
        <linearGradient id={g} x1="0" x2="1">
          <stop offset="0" stopColor={k.body} /><stop offset=".45" stopColor="#8a7a78" /><stop offset="1" stopColor={k.body} />
        </linearGradient>
      </defs>
      {/* fine antennae with clubbed tips */}
      <g fill="none" stroke={k.body} strokeWidth=".7" strokeLinecap="round">
        <path d="M9 30 C 7 20, 3 12, 0 4" /><path d="M11 30 C 13 20, 17 12, 20 4" />
      </g>
      <ellipse cx="0.6" cy="4.2" rx="1.1" ry="1.7" fill={k.body} /><ellipse cx="19.4" cy="4.2" rx="1.1" ry="1.7" fill={k.body} />
      {/* head, furry thorax, slim segmented abdomen */}
      <circle cx="10" cy="33" r="3.2" fill={`url(#${g})`} />
      <ellipse cx="10" cy="45" rx="3.6" ry="8.5" fill={`url(#${g})`} />
      <ellipse cx="10" cy="45" rx="3.6" ry="8.5" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth=".6" strokeDasharray=".5 1" />
      <ellipse cx="10" cy="71" rx="2.5" ry="16" fill={`url(#${g})`} />
      <g stroke="#fff" strokeOpacity=".22" strokeWidth=".5">
        {[60, 66, 72, 78, 84].map((y) => <path key={y} d={`M7.8 ${y} Q10 ${y + 1.2} 12.2 ${y}`} fill="none" />)}
      </g>
    </svg>
  );
}
