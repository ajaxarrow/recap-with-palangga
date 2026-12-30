import type { RefObject } from "react";
import { DoodleHeart } from "./Hearts";
import Reveal from "./Reveal";

type Props = {
  root: RefObject<HTMLElement | null>;
  greeting: string;
  paragraphs: readonly string[];
  signOff: string;
  signature: string;
  delay?: number;
};

export default function Letter({ root, greeting, paragraphs, signOff, signature, delay = 0 }: Props) {
  return (
    <div className="space-y-4 text-[17px] leading-[1.7]">
      <Reveal root={root} delay={delay}>
        <p className="text-[19px] italic">{greeting}</p>
      </Reveal>
      {paragraphs.map((text, i) => (
        <Reveal key={i} root={root} delay={delay + Math.min(i + 1, 2) * 0.35}>
          <p>{text}</p>
        </Reveal>
      ))}
      <Reveal root={root} delay={delay + 0.3}>
        <p className="flex items-end justify-end gap-3 pr-1 font-hand text-[30px] leading-[1.05] text-maroon">
          <DoodleHeart className="mb-1 h-6 w-7 -rotate-12 text-rose" />
          <span>
            {signOff}
            <br />
            {signature}
          </span>
        </p>
      </Reveal>
    </div>
  );
}
