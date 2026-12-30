import { PixelHeart } from "./Decor";
import { DoodleHeart, Heart } from "./Hearts";

// Slow drifting hearts behind the cards. Positions are in percent of the window.
const hearts = [
  { x: 2, y: 4, size: 26, kind: "doodle", tone: "text-maroon/55" },
  { x: 24, y: 1, size: 14, kind: "pixel", tone: "text-rose" },
  { x: 71, y: 3, size: 18, kind: "solid", tone: "text-rose/80" },
  { x: 92, y: 13, size: 16, kind: "pixel", tone: "text-maroon/60" },
  { x: 0, y: 22, size: 15, kind: "solid", tone: "text-maroon/40" },
  { x: 95, y: 34, size: 22, kind: "doodle", tone: "text-maroon/50" },
  { x: 1, y: 47, size: 18, kind: "pixel", tone: "text-rose" },
  { x: 94, y: 57, size: 14, kind: "solid", tone: "text-rose" },
  { x: 0, y: 69, size: 24, kind: "doodle", tone: "text-maroon/45" },
  { x: 92, y: 78, size: 18, kind: "pixel", tone: "text-maroon/55" },
  { x: 8, y: 92, size: 20, kind: "solid", tone: "text-rose/90" },
  { x: 84, y: 95, size: 26, kind: "doodle", tone: "text-maroon/50" },
  { x: 44, y: 97, size: 13, kind: "pixel", tone: "text-rose" },
] as const;

const shapes = { solid: Heart, doodle: DoodleHeart, pixel: PixelHeart };

export default function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((h, i) => {
        const Shape = shapes[h.kind];
        return (
          <span
            key={i}
            className="heart-drift absolute block"
            style={{ left: `${h.x}%`, top: `${h.y}%`, width: h.size, animationDuration: `${7 + (i % 5) * 2}s`, animationDelay: `-${i * 1.7}s` }}
          >
            <Shape className={`block h-auto w-full ${h.tone}`} />
          </span>
        );
      })}
    </div>
  );
}
