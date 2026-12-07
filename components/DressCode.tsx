"use client";
import { useWedding } from "./WeddingProvider";
import Photo from "./Photo";
import SectionButterflies from "./SectionButterflies";
import type { DressGroup } from "@/lib/wedding";

// Bold every "Semi formal / Formal" or "Formal / Semi-Formal" (any case/spacing) so the attire stands out.
function highlightAttire(text: string) {
  return text.split(/((?:semi[\s-]?formal\s*\/\s*formal)|(?:formal(?:\s+attire)?\s*\/\s*semi[\s-]?formal))/gi).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="attire-hl">{part}</strong> : part
  );
}

/** A palette as plain colour circles, each with its name beneath. */
function PaintPalette({ colors, names = [], label }: { colors: string[]; names?: string[]; label: string }) {
  return (
    <ul className={`paint paint-n${Math.min(colors.length, 6)}`} aria-label={label}>
      {colors.map((c, i) => (
        <li key={c + i} className="paint-swatch" style={{ ["--c" as string]: c, ["--i" as string]: i }}>
          <span className="paint-dot" />
          <span className="paint-name">{names[i] || c.toUpperCase()}</span>
        </li>
      ))}
    </ul>
  );
}

function AttireCard({ g, i }: { g: DressGroup; i: number }) {
  const { motif } = useWedding();
  // a palette colour that is also a motif colour borrows its name
  const colorNames = (cs: string[]) => cs.map((c) => motif.find((m) => m.hex.toLowerCase() === c.toLowerCase())?.name ?? "");
  const pics = [
    g.image && { src: g.image, label: g.imageLabel },
    g.image2 && { src: g.image2, label: g.image2Label },
  ].filter(Boolean) as { src: string; label?: string }[];
  return (
    <article className={`attire-card reveal d${Math.min(i, 2) + 1} ${pics.length > 1 ? "has-pair" : ""}`}>
      <header className="ac-head">
        <span className="ac-orn" aria-hidden />
        <h3 className="ac-title">{g.title}</h3>
        {g.intro && <p className="ac-intro">{highlightAttire(g.intro)}</p>}
      </header>

      {pics.length > 0 && (
        <div className="ac-pics">
          {pics.map((p) => (
            <figure key={p.src} className="ac-pic">
              <img src={p.src} alt={`${g.title}${p.label ? ` — ${p.label}` : ""} attire inspiration`} loading="lazy" decoding="async" />
              {p.label && <figcaption>{p.label}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {(g.gentlemen || g.ladies) && (
        <div className="attire">
          {g.gentlemen && <div className="attire-col"><h4>Gentlemen</h4><p>{highlightAttire(g.gentlemen)}</p></div>}
          {g.gentlemen && g.ladies && <span className="attire-sep" aria-hidden />}
          {g.ladies && <div className="attire-col"><h4>Ladies</h4><p>{highlightAttire(g.ladies)}</p></div>}
        </div>
      )}

      {g.colors.length > 0 && (
        <div className="ac-palette">
          <small>Palette</small>
          <PaintPalette colors={g.colors} names={g.colorNames ?? colorNames(g.colors)} label={`${g.title} colour palette`} />
        </div>
      )}

      {g.note && <p className="ac-note">{g.note}</p>}
      {g.closing && <p className="ac-closing">{g.closing}</p>}
    </article>
  );
}

export default function DressCode() {
  const wedding = useWedding();
  const dc = wedding.dressCode;
  const groups = dc.showGroups === false ? [] : dc.groups.filter((g) => !g.hidden);
  const showMotif = dc.showMotif !== false && wedding.motif.length > 0;

  return (
    <section id="dress-code" className="sec-cream">
      <div className="dress-hero">
        <div className="bg-photo"><Photo name="dresscode" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          <p className="eyebrow">Dress Code</p>
          <h2 className="title">What to <em>Wear</em></h2>
          <div className="rule" />
          {dc.subtitle && <p className="dress-sub">{dc.subtitle}</p>}
        </div>
      </div>
      <div className="section dress-body" style={{ paddingTop: 30 }}>
        {dc.showGuide !== false && dc.guideImage && (
          <figure className="dress-guide reveal d1">
            <img src={dc.guideImage} alt="Guest attire guide in the wedding colors" loading="lazy" decoding="async" />
            <figcaption>Attire Inspiration</figcaption>
          </figure>
        )}
        <div className="narrow">
          {dc.kind && <p className="dress-kind reveal">{dc.kind}</p>}
          {showMotif && (
            <div className="motif reveal d1">
              {wedding.motif.map((c, i) => (
                <div key={c.hex + c.name} className="motif-item" style={{ ["--i" as string]: i }}>
                  <span className="motif-dot" style={{ background: c.hex }} />
                  <span className="motif-name">{c.name}</span>
                </div>
              ))}
            </div>
          )}
          {dc.intro && <p className="dress-note reveal d1">{highlightAttire(dc.intro)}</p>}
        </div>
        {groups.length > 0 && (
          <div className="attire-cards">
            {groups.map((g, i) => <AttireCard key={g.title + i} g={g} i={i} />)}
          </div>
        )}
      </div>
      <SectionButterflies id="dresscode" perch=".dress-hero .title, .dress-guide, .ac-title, .ac-pic, .motif, .ac-palette small" count={3} />
    </section>
  );
}
