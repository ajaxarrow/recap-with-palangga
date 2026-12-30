"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { recap } from "@/content/recap";

type Props = {
  label: string;
  slides: ReactNode[];
};

// Swipeable cards using native scroll snapping, so vertical scrolling never
// fights the swipe. Also works with buttons, arrow keys and mouse dragging.
export default function Carousel({ label, slides }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; index: number } | null>(null);
  const [index, setIndex] = useState(0);
  const last = slides.length - 1;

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
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="flex min-h-0 flex-1 flex-col gap-2"
    >
      <div
        ref={track}
        tabIndex={0}
        onScroll={(e) => setIndex(Math.max(0, Math.min(last, Math.round(e.currentTarget.scrollLeft / step()))))}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="no-scrollbar -mx-4 flex min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden px-8 py-2 select-none"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            inert={i !== index}
            className="flex min-h-0 w-full shrink-0 snap-center flex-col"
          >
            {slide}
          </div>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between px-1">
        <Arrow label={recap.labels.previous} disabled={index === 0} onClick={() => goTo(index - 1)} flip />
        <div className="flex items-center gap-2" aria-hidden>
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-maroon" : "w-2 bg-rose"}`}
            />
          ))}
        </div>
        <Arrow label={recap.labels.next} disabled={index === last} onClick={() => goTo(index + 1)} />
      </div>
      <p className="sr-only" aria-live="polite">
        {index + 1} of {slides.length}
      </p>
    </div>
  );
}

function Arrow(props: { label: string; disabled: boolean; onClick: () => void; flip?: boolean }) {
  return (
    <button
      type="button"
      aria-label={props.label}
      aria-disabled={props.disabled}
      onClick={props.onClick}
      className="grid h-11 w-11 place-items-center rounded-full border border-maroon/35 bg-cream text-maroon aria-disabled:cursor-default aria-disabled:opacity-35"
    >
      <svg aria-hidden viewBox="0 0 24 24" className={`h-5 w-5 ${props.flip ? "-scale-x-100" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5.500 15.500 12 9 18.500" />
      </svg>
    </button>
  );
}
