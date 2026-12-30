"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { recap } from "@/content/recap";
import { preloadDone, preloadProgress, startPreload } from "@/lib/preload";
import { Bow, PixelHeart } from "../ui/Decor";
import { HEART_PATH } from "../ui/Hearts";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";

const SLOW_AFTER = 20_000;

// The heart fills with the real download progress.
export default function Loading({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    startPreload();
    // long enough to read the slogan; shorter when everything is already here
    const minimum = preloadDone() ? 1200 : 2600;
    const begin = performance.now();
    let value = 0;
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - begin;
      const goal = Math.min(preloadProgress(), elapsed / minimum);
      // ease towards the goal, never backwards
      value = Math.max(value, value + (goal - value) * 0.25);
      if (preloadDone() && elapsed >= minimum) value = 1;
      setShown(value);
      if (elapsed > SLOW_AFTER) setSlow(true);
      if (value === 1) {
        window.clearInterval(tick);
        window.setTimeout(onDone, 350);
      }
    }, 50);
    return () => window.clearInterval(tick);
  }, [onDone]);

  const percent = Math.floor(shown * 100);

  return (
    <Scene label={recap.loading.status}>
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <Paper tone="maroon" edge="scallop" className="w-full max-w-[340px]" innerClassName="items-center gap-6 px-7 py-14 text-center text-cream">
          <Bow className="absolute -top-3 left-1/2 w-20 -translate-x-1/2 text-rose" />
          <PixelHeart className="absolute top-9 left-8 w-4 text-rose" />
          <PixelHeart className="absolute top-16 right-9 w-3 text-rose-pale" />
          <div
            role="progressbar"
            aria-label={recap.loading.status}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            className="flex flex-col items-center gap-2"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-36 w-36 overflow-visible">
              <defs>
                <clipPath id="heart-fill">
                  <path d={HEART_PATH} />
                </clipPath>
              </defs>
              <g clipPath="url(#heart-fill)">
                <rect x="0" y={reduce && percent < 100 ? 12 : 20.8 - 17 * shown} width="24" height="20" fill="#ecd0cd" />
              </g>
              <path d={HEART_PATH} fill="none" stroke="#ecd0cd" strokeWidth="0.45" strokeLinejoin="round" />
            </svg>
            <p className="text-[15px] text-rose-pale tabular-nums">{percent}%</p>
          </div>
          <p data-scene-focus tabIndex={-1} className="max-w-[16ch] text-[22px] leading-snug text-balance italic">
            {recap.loading.slogan}
          </p>
        </Paper>
        <div className="h-11">
          {slow && percent < 100 && (
            <button type="button" onClick={onDone} className="min-h-11 rounded-full border border-maroon bg-cream px-6 text-maroon italic">
              {recap.loading.openNow}
            </button>
          )}
        </div>
      </div>
    </Scene>
  );
}
