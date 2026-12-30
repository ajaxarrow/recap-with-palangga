"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import Reveal from "./Reveal";
import SignOff from "./SignOff";
import { useTyping } from "./useTyping";

type Props = {
  root: RefObject<HTMLElement | null>;
  greeting: string;
  paragraphs: readonly string[];
  signOff: string;
  signature: string;
  /** the Next button, shown after the letter */
  children: ReactNode;
};

// A letter that types itself out from the first word to the signature.
// A tap shows the rest at once.
export default function TypedLetter({ root, greeting, paragraphs, signOff, signature, children }: Props) {
  const caret = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [go, setGo] = useState(false);
  const pieces = [greeting, ...paragraphs, signOff, signature];
  const { count, done, finish } = useTyping(pieces.join("\n"), go);

  useEffect(() => {
    const timer = window.setTimeout(() => setGo(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || done) return;
    const events = ["click", "touchmove", "wheel", "keydown"];
    events.forEach((name) => el.addEventListener(name, finish, { passive: true }));
    return () => events.forEach((name) => el.removeEventListener(name, finish));
  }, [root, done, finish]);

  // on small phones the page follows the writing
  useEffect(() => {
    const el = root.current;
    if (!el || !caret.current || reduce) return;
    const below = caret.current.getBoundingClientRect().bottom - (el.getBoundingClientRect().bottom - 48);
    if (below > 0) el.scrollBy({ top: below + 60, behavior: "smooth" });
  }, [count, root, reduce]);

  // finish with the signature and the button in full view
  const ended = go && done && !reduce;
  useEffect(() => {
    if (ended) root.current?.scrollTo({ top: root.current.scrollHeight, behavior: "smooth" });
  }, [ended, root]);

  const typed = (index: number) => {
    const text = pieces[index];
    const start = pieces.slice(0, index).reduce((sum, piece) => sum + piece.length + 1, 0);
    const shown = Math.max(0, Math.min(text.length, count - start));
    const writing = !done && count >= start && count <= start + text.length;
    // the hidden half keeps its place, so lines never jump
    return (
      <>
        {text.slice(0, shown)}
        {writing && <span ref={caret} className="typing-caret" />}
        <span className="opacity-0">{text.slice(shown)}</span>
      </>
    );
  };

  const last = pieces.length - 1;
  const signing = count >= pieces.slice(0, last - 1).reduce((sum, piece) => sum + piece.length + 1, 0);
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] short:space-y-5">
      <p className="text-[21px] italic">{typed(0)}</p>
      {paragraphs.map((_, i) => (
        <p key={i}>{typed(i + 1)}</p>
      ))}
      <div className={`transition-opacity duration-700 ${signing ? "" : "opacity-0"}`}>
        <SignOff>
          {typed(last - 1)}
          <br />
          {typed(last)}
        </SignOff>
      </div>
      <Reveal root={root} hold={!done} delay={0.3} duration={0.9}>
        <div className="pt-3 pb-1">{children}</div>
      </Reveal>
    </div>
  );
}
