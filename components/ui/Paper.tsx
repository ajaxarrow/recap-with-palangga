import type { CSSProperties, ReactNode } from "react";

type Offset = (i: number) => number;

// Builds a clip-path around the card. "offset" says how far point i sits inwards.
function outline(steps: number, offset: Offset) {
  const points: string[] = [];
  const at = (i: number) => +offset(i).toFixed(2);
  for (let i = 0; i < steps; i++) points.push(`${(i / steps) * 100}% ${at(i)}px`);
  for (let i = 0; i < steps; i++) points.push(`calc(100% - ${at(i)}px) ${(i / steps) * 100}%`);
  for (let i = 0; i < steps; i++) points.push(`${100 - (i / steps) * 100}% calc(100% - ${at(i)}px)`);
  for (let i = 0; i < steps; i++) points.push(`${at(i)}px ${100 - (i / steps) * 100}%`);
  return `polygon(${points.join(",")})`;
}

const edges = {
  // a soft torn edge: two slow waves and a little grain
  deckle: outline(56, (i) => 3 * (0.5 + 0.3 * Math.sin(i * 0.9) * Math.sin(i * 0.37) + 0.2 * (((i * 7919) % 11) / 10 - 0.5))),
  // scalloped, like lace: 18 rounded bumps per side
  scallop: outline(144, (i) => 7 * (1 - Math.sqrt(Math.sin((Math.PI * ((i % 8) + 0.5)) / 8.5)))),
};

const tones = {
  cream: "paper-grain",
  rose: "paper-grain paper-rose",
  maroon: "paper-grain paper-maroon",
};

type Props = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  tone?: keyof typeof tones;
  edge?: keyof typeof edges;
  /** smaller shadow, for cards inside a scrolling row */
  tight?: boolean;
};

export default function Paper({ children, className = "", innerClassName = "", style, tone = "cream", edge = "deckle", tight }: Props) {
  return (
    <div className={`relative flex min-h-0 flex-col ${className}`} style={style}>
      {/* the shadow sits on the background only, so scrolling and spinning content stays smooth */}
      <div aria-hidden className={`absolute inset-0 ${tight ? "paper-shadow-tight" : "paper-shadow"}`}>
        <div className={`h-full w-full ${tones[tone]}`} style={{ clipPath: edges[edge] }} />
      </div>
      {/* stitched line inside the lace edge */}
      {edge === "scallop" && (
        <div aria-hidden className={`pointer-events-none absolute inset-3 rounded-md border border-dashed ${tone === "maroon" ? "border-rose-pale/55" : "border-maroon/30"}`} />
      )}
      <div className={`relative flex min-h-0 flex-1 flex-col ${innerClassName}`}>{children}</div>
    </div>
  );
}
