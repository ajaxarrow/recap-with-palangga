"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { recap } from "@/content/recap";
import { burstFrom } from "@/lib/burst";
import { Bow, PixelHeart, Stamp, TulipDoodle } from "../ui/Decor";
import { DoodleHeart, HEART_PATH } from "../ui/Hearts";
import Paper from "../ui/Paper";

const wax =
  "M50 4c9-1 14 6 21 9s17 4 19 13-1 14 3 24-3 16-7 23-4 16-14 18-14 1-23 5-16-2-22-7-15-4-19-13 1-15-3-24 2-15 6-22 4-17 14-20 16-5 25-6Z";

function SealHalf({ side, broken }: { side: "left" | "right"; broken: boolean }) {
  const dir = side === "left" ? -1 : 1;
  const clip = side === "left" ? "polygon(0 0,52% 0,44% 30%,55% 52%,45% 74%,52% 100%,0 100%)" : "polygon(52% 0,100% 0,100% 100%,52% 100%,45% 74%,55% 52%,44% 30%)";
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 100 100"
      className="absolute inset-0 h-full w-full"
      style={{ clipPath: clip }}
      animate={broken ? { x: dir * 26, y: 14, rotate: dir * 24, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <path d={wax} fill="#e9c2c0" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#c98a8f" strokeWidth="3" />
      <path d={HEART_PATH} transform="translate(27.500 28) scale(1.900)" fill="#7a1f2e" />
    </motion.svg>
  );
}

// The closed letter. Tapping it breaks the seal, opens the flap and lifts the page out.
export default function Envelope({ onOpened }: { onOpened: () => void }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onOpened, reduce ? 0 : 1600);
    return () => window.clearTimeout(timer);
  }, [open, onOpened, reduce]);

  return (
    <Paper tone="rose" edge="scallop" className="flex-1" innerClassName="items-center justify-center gap-8 overflow-hidden px-6 short:gap-5">
      <DoodleHeart className="absolute top-8 right-8 h-8 w-9 rotate-12 text-maroon" />
      <TulipDoodle className="absolute bottom-7 left-7 w-9 -rotate-12 text-maroon" />
      <TulipDoodle className="absolute right-7 bottom-9 w-7 rotate-12 text-rose" />
      <Bow className="absolute top-7 left-6 w-14 -rotate-12 text-maroon" />
      <PixelHeart className="absolute top-[18%] left-[18%] w-4 text-rose" />
      <h1 data-scene-focus tabIndex={-1} className="font-hand text-4xl text-maroon">
        {recap.letterOne.envelopeTo}
      </h1>

      <button
        type="button"
        aria-label={recap.letterOne.openLabel}
        onClick={(e) => {
          if (!open) burstFrom(e.currentTarget, 12);
          setOpen(true);
        }}
        className="relative aspect-[10/7] w-full max-w-[300px] rounded-md"
        style={{ perspective: 900 }}
      >
        <span aria-hidden className="absolute inset-0 rounded-md bg-[#4f111d] shadow-[0_14px_24px_rgb(92_21_33/0.22)]" />

        {/* the page inside */}
        <motion.span
          aria-hidden
          className="paper-grain absolute inset-x-4 top-3 bottom-3 rounded-sm px-5 pt-5 text-left"
          style={{ zIndex: open ? 2 : 1 }}
          animate={open ? { y: "-58%" } : { y: 0 }}
          transition={{ delay: 0.75, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-[17px] italic">{recap.letterOne.greeting}</span>
          {[92, 100, 84, 96].map((w, i) => (
            <span key={i} className="mt-3 block h-px bg-rose/70" style={{ width: `${w}%` }} />
          ))}
        </motion.span>

        {/* front pocket */}
        <svg aria-hidden viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 z-[3] h-full w-full">
          <path d="M0 0 50 40 0 70Z" fill="#7a1f2e" />
          <path d="M100 0 50 40 100 70Z" fill="#7a1f2e" />
          <path d="M0 70 50 32 100 70Z" fill="#8c2a3b" />
          <path d="M0 70 50 32 100 70" fill="none" stroke="#ecd0cd" strokeWidth="0.7" />
        </svg>

        <Stamp className="absolute right-3 bottom-2 z-[3] w-9 rotate-6" />

        {/* flap */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[62%] origin-top"
          animate={open ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 4 }}
          transition={{ delay: 0.3, duration: 0.55, zIndex: { delay: 0.55, duration: 0 } }}
        >
          <svg viewBox="0 0 100 44" preserveAspectRatio="none" className="h-full w-full">
            <path d="M0 0H100L54 41Q50 44 46 41Z" fill="#932f41" stroke="#ecd0cd" strokeWidth="0.7" />
          </svg>
        </motion.span>

        <span aria-hidden className="absolute top-[62%] left-1/2 z-[5] block h-20 w-20 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_3px_3px_rgb(74_18_28/0.4)]">
          <SealHalf side="left" broken={open} />
          <SealHalf side="right" broken={open} />
        </span>
      </button>

      <p className="text-[17px] text-ink-soft italic">{recap.letterOne.openHint}</p>
    </Paper>
  );
}
