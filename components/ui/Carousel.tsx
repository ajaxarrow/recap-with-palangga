"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { recap } from "@/content/recap";
import NextButton from "./NextButton";

type Props = {
  label: string;
  count: number;
  renderSlide: (i: number) => ReactNode;
  /** label of the button below, which shows one card at a time */
  next: string;
  /** called when Next is tapped on the last card */
  onFinish: () => void;
};

// Swipeable cards using native scroll snapping, so vertical scrolling never
// fights the swipe. Also works with buttons, arrow keys and mouse dragging.
export default function Carousel({ label, count, renderSlide, next, onFinish }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; index: number } | null>(null);
  const [index, setIndex] = useState(0);
  const last = count - 1;
  const position = `${index + 1} of ${count}`;

  const step = () => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    return first && second ? second.offsetLeft - first.offsetLeft : 1;
  };

  const goTo = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = Math.max(0, Math.min(last, i));
    track.current?.scrollTo({ left: target * step(), behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    goTo(index + (e.key === "ArrowRight" ? 1 : -1));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, index };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.scrollSnapType = "none";
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    e.currentTarget.style.scrollSnapType = "";
    const moved = e.clientX - start.x;
    goTo(Math.abs(moved) > 40 ? start.index + (moved < 0 ? 1 : -1) : start.index);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="flex min-h-0 flex-1 flex-col gap-2 short:gap-0.5">
      <div
        ref={track}
        tabIndex={0}
        onScroll={(e) => setIndex(Math.max(0, Math.min(last, Math.round(e.currentTarget.scrollLeft / step()))))}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="no-scrollbar -mx-4 flex min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden px-7 py-2 select-none"
      >
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            inert={i !== index}
            className="flex min-h-0 w-full shrink-0 snap-center snap-always flex-col"
          >
            {renderSlide(i)}
          </div>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 px-1">
        <Arrow label={recap.labels.previous} disabled={index === 0} onClick={() => goTo(index - 1)} />
        {count > 8 ? (
          <div aria-hidden className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[15px] leading-none italic tabular-nums">{position}</span>
            <span className="block h-2.5 w-full max-w-44 overflow-hidden bg-rose-pale [clip-path:polygon(0_0,100%_0,calc(100%-5px)_50%,100%_100%,0_100%,5px_50%)]">
              <span className="block h-full origin-left bg-maroon transition-transform duration-300" style={{ transform: `scaleX(${(index + 1) / count})` }} />
            </span>
          </div>
        ) : (
          <div aria-hidden className="flex items-center gap-2">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className={`h-2 rounded-full ${i === index ? "w-5 bg-maroon" : "w-2 bg-rose"}`} />
            ))}
          </div>
        )}
        <span aria-hidden className="w-11 shrink-0" />
      </div>
      <p className="sr-only" aria-live="polite">
        {position}
      </p>
      <div className="shrink-0 pt-1">
        <NextButton label={next} onClick={() => (index < last ? goTo(index + 1) : onFinish())} />
      </div>
    </div>
  );
}

function Arrow(props: { label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={props.label}
      aria-disabled={props.disabled}
      onClick={props.onClick}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-maroon/35 bg-cream text-maroon aria-disabled:cursor-default aria-disabled:opacity-35"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 -scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5.5 15.5 12 9 18.5" />
      </svg>
    </button>
  );
}
