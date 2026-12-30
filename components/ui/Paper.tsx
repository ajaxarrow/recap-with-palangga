import type { CSSProperties, ReactNode } from "react";

// A torn, slightly uneven paper edge made from a fixed list of small offsets.
function deckle(steps: number, depth: number) {
  // two slow waves and a little grain keep the edge soft, not saw-toothed
  const jitter = (i: number) =>
    +(depth * (0.5 + 0.3 * Math.sin(i * 0.9) * Math.sin(i * 0.37) + 0.2 * (((i * 7919) % 11) / 10 - 0.5))).toFixed(2);
  const points: string[] = [];
  for (let i = 0; i < steps; i++) points.push(`${(i / steps) * 100}% ${jitter(i)}px`);
  for (let i = 0; i < steps; i++) points.push(`calc(100% - ${jitter(i + 3)}px) ${(i / steps) * 100}%`);
  for (let i = 0; i < steps; i++) points.push(`${100 - (i / steps) * 100}% calc(100% - ${jitter(i + 5)}px)`);
  for (let i = 0; i < steps; i++) points.push(`${jitter(i + 1)}px ${100 - (i / steps) * 100}%`);
  return `polygon(${points.join(",")})`;
}

const edge = deckle(56, 3);

type Props = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  /** smaller shadow, for cards inside a scrolling row */
  tight?: boolean;
};

export default function Paper({ children, className = "", innerClassName = "", style, tight }: Props) {
  return (
    <div className={`relative flex min-h-0 flex-col ${className}`} style={style}>
      {/* the shadow sits on the background only, so scrolling and spinning content stays smooth */}
      <div aria-hidden className={`absolute inset-0 ${tight ? "paper-shadow-tight" : "paper-shadow"}`}>
        <div className="paper-grain h-full w-full" style={{ clipPath: edge }} />
      </div>
      <div className={`relative flex min-h-0 flex-1 flex-col ${innerClassName}`}>{children}</div>
    </div>
  );
}
