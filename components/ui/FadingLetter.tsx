"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import Reveal from "./Reveal";
import SignOff from "./SignOff";

type Props = {
  root: RefObject<HTMLElement | null>;
  greeting: string;
  paragraphs: readonly string[];
  /** one line set large in handwriting, right after the first paragraph */
  highlight: string;
  signOff: string;
  signature: string;
  /** seconds before the first word */
  delay?: number;
  /** the Next button, shown after the letter */
  children: ReactNode;
};

const WORD_MS = 105; // from one word to the next
const BIG_WORD_MS = 260;

type BlockProps = {
  root: RefObject<HTMLElement | null>;
  text: string;
  className?: string;
  step?: number;
  /** its turn has come */
  turn: boolean;
  /** she is scrolling by herself, so start as soon as it is on screen */
  free: boolean;
  /** show everything now */
  all: boolean;
  onDone: () => void;
};

// One paragraph whose words fade in one after another.
function Words({ root, text, className, step = WORD_MS, turn, free, all, onDone }: BlockProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const seen = useInView(ref, { root, once: true, amount: 0.12 });
  const reduce = useReducedMotion();
  const [late, setLate] = useState(false);
  const words = text.split(" ");
  const instant = all || !!reduce;
  const start = instant || late || (seen && (turn || free));

  // bring the next paragraph up, unless she is scrolling herself
  useEffect(() => {
    const el = root.current;
    if (!turn || free || instant || !el || !ref.current) return;
    const box = el.getBoundingClientRect();
    const mine = ref.current.getBoundingClientRect();
    if (mine.bottom > box.bottom - 24) el.scrollTo({ top: el.scrollTop + mine.top - box.top - box.height * 0.28, behavior: "smooth" });
    // never leave her waiting, even if the screen check does not fire
    const timer = window.setTimeout(() => setLate(true), 2500);
    return () => window.clearTimeout(timer);
  }, [turn, free, instant, root]);

  useEffect(() => {
    if (!start) return;
    const timer = window.setTimeout(onDone, instant ? 0 : words.length * step + 250);
    return () => window.clearTimeout(timer);
  }, [start, instant, words.length, step, onDone]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i}>
          <span className={instant ? "" : start ? "word-in" : "opacity-0"} style={{ "--wait": `${i * step}ms` } as CSSProperties}>
            {word}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}

// A long letter that appears word by word. A tap shows the rest at once.
export default function FadingLetter({ root, greeting, paragraphs, highlight, signOff, signature, delay = 0, children }: Props) {
  const [turn, setTurn] = useState(-1);
  const [free, setFree] = useState(false);
  const [all, setAll] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setTurn((t) => Math.max(t, 0)), delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const scroll = () => setFree(true);
    const show = (e: Event) => {
      // taps on the record and other buttons do their own thing
      if (!(e.target as HTMLElement).closest("button")) setAll(true);
    };
    el.addEventListener("touchmove", scroll, { passive: true });
    el.addEventListener("wheel", scroll, { passive: true });
    el.addEventListener("keydown", scroll);
    el.addEventListener("click", show);
    return () => {
      el.removeEventListener("touchmove", scroll);
      el.removeEventListener("wheel", scroll);
      el.removeEventListener("keydown", scroll);
      el.removeEventListener("click", show);
    };
  }, [root]);

  const blocks = [
    { text: greeting, className: "text-[21px] italic", step: BIG_WORD_MS },
    { text: paragraphs[0] },
    { text: highlight, className: "py-3 text-center font-hand text-[38px] leading-[1.05] text-balance text-maroon", step: BIG_WORD_MS },
    ...paragraphs.slice(1).map((text) => ({ text })),
  ];
  const finished = turn >= blocks.length;
  // finish with the signature and the button in full view
  useEffect(() => {
    if (finished && !free && !all) root.current?.scrollTo({ top: root.current.scrollHeight, behavior: "smooth" });
  }, [finished, free, all, root]);
  const onDone = useCallback((i: number) => setTurn((t) => Math.max(t, i + 1)), []);

  return (
    <div className="space-y-6 text-[17px] leading-[1.8] short:space-y-5">
      {blocks.map((block, i) => (
        <Turn key={i} index={i} report={onDone} {...block} root={root} turn={turn >= i} free={free} all={all} />
      ))}
      <Reveal root={root} hold={!finished} duration={1.2}>
        <SignOff>
          {signOff}
          <br />
          {signature}
        </SignOff>
      </Reveal>
      <Reveal root={root} hold={!finished} delay={0.6} duration={1}>
        <div className="pt-3 pb-1">{children}</div>
      </Reveal>
    </div>
  );
}

function Turn({ index, report, ...rest }: Omit<BlockProps, "onDone"> & { index: number; report: (i: number) => void }) {
  const onDone = useCallback(() => report(index), [report, index]);
  return <Words {...rest} onDone={onDone} />;
}
