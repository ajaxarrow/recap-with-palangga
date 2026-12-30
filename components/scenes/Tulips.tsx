"use client";

import { useCallback, useState } from "react";
import { recap } from "@/content/recap";
import { Bow, PixelHeart } from "../ui/Decor";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";
import Bouquet from "./tulips/Bouquet";

export default function Tulips({ onNext }: { onNext: () => void }) {
  const { title, message, hint, next } = recap.tulips;
  // the flat picture cannot be turned, so the hint is hidden then
  const [flat, setFlat] = useState(false);
  const onFallback = useCallback(() => setFlat(true), []);
  return (
    <Scene label={recap.menu.tulips}>
      <Paper tone="maroon" edge="scallop" className="flex-1" innerClassName="py-2">
        <div className="soft-scroll flex min-h-0 flex-1 flex-col px-5 py-4 text-center text-cream short:py-2">
          <h1 data-scene-focus tabIndex={-1} className="shrink-0 text-[28px] leading-tight italic">
            {title}
          </h1>
          <div className="relative mt-3 min-h-64 flex-1 overflow-hidden rounded-t-[999px] rounded-b-xl border-4 border-rose-pale bg-[radial-gradient(circle_at_50%_40%,#fffaf4,#f0d9d6)]">
            <Bouquet onFallback={onFallback} />
            <PixelHeart className="pointer-events-none absolute top-[22%] left-4 w-4 text-rose" />
            <PixelHeart className="pointer-events-none absolute top-[34%] right-4 w-3 text-maroon" />
            <Bow className="pointer-events-none absolute top-3 left-1/2 w-10 -translate-x-1/2 text-rose" />
          </div>
          <p className="shrink-0 pt-1 text-[15px] text-rose-pale italic">{flat ? "" : hint}</p>
          <p className="mx-auto max-w-[24ch] shrink-0 pt-2 text-[19px] leading-snug text-balance">{message}</p>
        </div>
      </Paper>
      <div className="shrink-0">
        <NextButton label={next} onClick={onNext} />
      </div>
    </Scene>
  );
}
