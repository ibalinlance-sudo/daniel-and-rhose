"use client";
// "Our Story": a photo-booth strip (the chapters' photos, top to bottom) beside the story itself (one paragraph per
// chapter), signed "With love" and the couple's names. Edited in the dashboard's Love Story tab.
// The strip is dropped in with a slight tilt; the paragraphs rise in one after another (RevealObserver adds .in).
import Image from "next/image";
import { useWedding } from "./WeddingProvider";
import CoupleName from "./CoupleName";
import Bubbles from "./Bubbles";
import SectionButterflies from "./SectionButterflies";


export default function LoveStory() {
  const { loveStory } = useWedding();
  const chapters = (loveStory?.chapters ?? []).filter((c) => c.title || c.text || c.image);
  if (!chapters.length) return null;
  const photos = chapters.filter((c) => c.image).slice(0, 4);
  const paragraphs = chapters.filter((c) => c.text);

  return (
    <section id="love-story" className="section story-booth">
      <Bubbles variant="scatter" />
      {/* butterflies that flutter in and settle on the strip, the titles and the signature (tap one to send it off) */}
      <SectionButterflies id="story" perch=".sb-title, .sb-strip, .sb-shot, .sb-ch-title, .sb-names" count={4} />
      <div className="container">
        <header className="sec-head reveal">
          <h2 className="sb-title">
            {loveStory.title || "Our Story"}
          </h2>
          {loveStory.intro && <p className="lead sb-intro">{loveStory.intro}</p>}
        </header>

        <div className={`sb-grid ${photos.length ? "" : "sb-no-strip"}`}>
          {photos.length > 0 && (
            <figure className="sb-strip reveal">
              <span className="sb-tape" aria-hidden />
              <img className="sb-bloom sb-bloom-1" src="/decoration/flowers/f5.webp" alt="" aria-hidden loading="lazy" />
              <img className="sb-bloom sb-bloom-2" src="/decoration/flowers/f9.webp" alt="" aria-hidden loading="lazy" />
              {photos.map((c, i) => (
                <span key={c.image + i} className="sb-shot">
                  {/* the strip shows ≤ 260px wide: serve a resized copy; uploaded/remote photos pass through untouched */}
                  <Image src={c.image} alt={c.title || `Daniel and Rhose, photo ${i + 1}`} fill sizes="(max-width: 759px) 44vw, 260px"
                    quality={80} unoptimized={!c.image.startsWith("/")} />
                </span>
              ))}
            </figure>
          )}

          <div className="sb-text">
            {/* a little vine: one bud per chapter, its title above the paragraph */}
            {paragraphs.map((c, i) => (
              <div key={i} className={`sb-chapter reveal d${Math.min(i, 3) + 1}`}>
                <span className="sb-bud" aria-hidden />
                {(c.when || c.title) && (
                  <h3 className="sb-ch-title">
                    {c.when && <span className="sb-when">{c.when}</span>}
                    {c.title}
                  </h3>
                )}
                <p className="sb-p">{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="sb-sign reveal">
          <span className="sb-with">{loveStory.eyebrow || "With love"}</span>
          <span className="sb-names"><CoupleName /></span>
        </footer>
      </div>
    </section>
  );
}
