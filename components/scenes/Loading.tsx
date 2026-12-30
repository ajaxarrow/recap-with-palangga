"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { recap } from "@/content/recap";
import { HEART_PATH } from "../ui/Hearts";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";

const DURATION = 3.2;

export default function Loading({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(onDone, DURATION * 1000 + 200);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <Scene label={recap.loading.status}>
      <div className="flex flex-1 items-center justify-center">
        <Paper className="w-full max-w-[340px]" innerClassName="items-center gap-7 px-7 py-12 text-center">
          <svg role="img" aria-label={recap.loading.status} viewBox="0 0 24 24" className="h-36 w-36 overflow-visible">
            <defs>
              <clipPath id="heart-fill">
                <path d={HEART_PATH} />
              </clipPath>
            </defs>
            <g clipPath="url(#heart-fill)">
              <motion.rect
                x="0"
                width="24"
                height="24"
                fill="#7a1f2e"
                initial={{ y: reduce ? 0 : 21 }}
                animate={{ y: 0 }}
                transition={{ duration: reduce ? 0 : DURATION, ease: "easeInOut" }}
              />
            </g>
            <path d={HEART_PATH} fill="none" stroke="#7a1f2e" strokeWidth="0.45" strokeLinejoin="round" />
          </svg>
          <p data-scene-focus tabIndex={-1} className="max-w-[16ch] text-[22px] leading-snug text-balance italic">
            {recap.loading.slogan}
          </p>
        </Paper>
      </div>
    </Scene>
  );
}
