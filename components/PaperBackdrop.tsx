"use client";
// The opening screen's look, for a section's background (Snap & Share, RSVP): scattered prints of the couple on light
// blush paper, spring blooms tucked between them, a soft veil in the middle so the card on top stays easy to read.
// Purely decorative. The section needs `position: relative; isolation: isolate` (the backdrop sits at z-index -1).
import { useWedding } from "./WeddingProvider";
import GhostFlowers from "./GhostFlowers";

export default function PaperBackdrop({ seed, offset = 0, captions = [] }: { seed: string; offset?: number; captions?: string[] }) {
  const wedding = useWedding();
  // six prints from the opening collage, starting at `offset` so two sections don't show the same ones
  const prints = [0, 1, 2, 3, 4, 5].map((i) => {
    const k = (i + offset) % 12;
    return wedding.photos.collage?.[k] ?? `/images/c${k + 1}.webp`;
  });
  return (
    <div className="snap-bg paper-bg" aria-hidden>
      {prints.map((src, i) => (
        <figure key={i} className={`snap-print sp${i + 1} ${captions[i] ? "pola" : ""}`}>
          <img src={src} alt="" loading="lazy" decoding="async" />
          {captions[i] && <figcaption>{captions[i]}</figcaption>}
        </figure>
      ))}
      <div className="snap-shade" />
      <GhostFlowers seed={`${seed}-paper`} count={14} className="paper-flowers" />
      <div className="intro-linen" />
      <div className="intro-leak" />
    </div>
  );
}
