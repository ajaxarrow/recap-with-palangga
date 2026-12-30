"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { DoodleHeart } from "./Hearts";
import Reveal from "./Reveal";
import { useTyping } from "./useTyping";

type Props = {
  root: RefObject<HTMLElement | null>;
  greeting: string;
  paragraphs: readonly string[];
  /** one line set large in handwriting, right after the first paragraph */
  highlight?: string;
  signOff: string;
  signature: string;
  /** seconds before the typing starts */
  delay?: number;
  /** bring the letter to the top before typing, when something sits above it */
  scrollTo?: boolean;
  /** the Next button, shown after the letter */
  children: ReactNode;
};

const TYPED = 2; // how many sentences are typed out; the rest fades in slowly

// Cuts the letter into sentences and notes which are typed and where they start.
function plan(paragraphs: readonly string[]) {
  let letters = 0;
  let order = 0;
  return paragraphs.map((paragraph) =>
    (paragraph.match(/[^.!?]+[.!?]+\s*/g) ?? [paragraph]).map((text) => {
      const line = { text, start: letters, typed: order++ < TYPED };
      letters += text.length;
      return line;
    }),
  );
}

export default function Letter({ root, greeting, paragraphs, highlight, signOff, signature, delay = 0, scrollTo, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [go, setGo] = useState(false);

  const lines = plan(paragraphs);
  const typedText = lines
    .flat()
    .filter((line) => line.typed)
    .map((line) => line.text)
    .join("");
  const { count, done, finish } = useTyping(typedText, go);

  // she can tap or scroll to skip the typing
  useEffect(() => {
    const el = root.current;
    if (!el || done) return;
    const skip = () => {
      setGo(true);
      finish();
    };
    el.addEventListener("click", skip);
    el.addEventListener("touchmove", skip, { passive: true });
    el.addEventListener("wheel", skip, { passive: true });
    el.addEventListener("keydown", skip);
    return () => {
      el.removeEventListener("click", skip);
      el.removeEventListener("touchmove", skip);
      el.removeEventListener("wheel", skip);
      el.removeEventListener("keydown", skip);
    };
  }, [root, done, finish]);

  useEffect(() => {
    if (go) return;
    const timer = window.setTimeout(() => {
      setGo(true);
      const el = root.current;
      if (scrollTo && !reduce && el && box.current) {
        const top = box.current.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop;
        el.scrollTo({ top: top - 28, behavior: "smooth" });
      }
    }, delay * 1000 + 900);
    return () => window.clearTimeout(timer);
  }, [go, delay, root, scrollTo, reduce]);

  return (
    <div ref={box} className="space-y-6 text-[17px] leading-[1.8] short:space-y-5">
      <Reveal root={root} delay={delay}>
        <p className="text-[21px] italic">{greeting}</p>
      </Reveal>
      {lines.map((parts, p) => {
        const typedHere = parts[0].typed;
        const body = parts.map(({ text, start, typed }, i) => {
          if (typed) {
            const shown = Math.max(0, Math.min(text.length, count - start));
            const writing = go && !done && count >= start && count < start + text.length;
            // the hidden half keeps its place, so lines never jump
            return (
              <span key={i}>
                {text.slice(0, shown)}
                {writing && <span className="typing-caret" />}
                <span className="opacity-0">{text.slice(shown)}</span>
              </span>
            );
          }
          return (
            <span key={i} className={typedHere ? "transition-opacity duration-[1800ms] ease-out" : ""} style={typedHere ? { opacity: done ? 1 : 0, transitionDelay: `${done ? 0.3 + i * 0.7 : 0}s` } : undefined}>
              {text}
            </span>
          );
        });
        return (
          <div key={p} className="space-y-6">
            {typedHere ? (
              <p>{body}</p>
            ) : (
              <Reveal root={root} hold={!done} delay={0.4} duration={1.9}>
                <p>{body}</p>
              </Reveal>
            )}
            {p === 0 && highlight && (
              <Reveal root={root} hold={!done} delay={1.8} duration={1.9}>
                <p className="py-3 text-center font-hand text-[38px] leading-[1.05] text-balance text-maroon">{highlight}</p>
              </Reveal>
            )}
          </div>
        );
      })}
      <Reveal root={root} hold={!done} delay={1.6} duration={1.9}>
        <p className="flex items-end justify-end gap-3 pt-1 pr-1 font-hand text-[32px] leading-[1.05] text-maroon">
          <DoodleHeart className="mb-1 h-6 w-7 -rotate-12 text-rose" />
          <span>
            {signOff}
            <br />
            {signature}
          </span>
        </p>
      </Reveal>
      <Reveal root={root} hold={!done} delay={1.8}>
        <div className="pt-3 pb-1">{children}</div>
      </Reveal>
    </div>
  );
}
