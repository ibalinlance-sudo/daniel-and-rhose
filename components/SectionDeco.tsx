// Soft background for a light section: a blush & lilac watercolour wash and a fine rose frame. The flowers come from
// GhostFlowers (scattered over every section in app/page.tsx). Purely decorative: sits behind the content.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr";

// `spots` is kept so existing callers still work; the corner flowers were replaced by the ghost flowers
export default function SectionDeco({ frame = true }: { spots?: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
    </div>
  );
}
