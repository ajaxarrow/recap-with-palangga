"use client";

import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import Scene from "../ui/Scene";
import MemoryCard, { type Memory } from "./memories/MemoryCard";

export default function Memories({ onNext }: { onNext: () => void }) {
  const { title, hint, next } = recap.memories;
  const photos: readonly Memory[] = recap.memories.photos;

  const slide = (i: number) => <MemoryCard memory={photos[i]} index={i} />;

  return (
    <Scene label={title}>
      <header className="shrink-0 text-center">
        <h1 data-scene-focus tabIndex={-1} className="text-[25px] leading-tight text-balance italic short:text-[21px]">
          {title}
        </h1>
        <p className="text-[15px] text-ink-soft short:hidden">{hint}</p>
      </header>
      <Carousel label={title} count={photos.length} renderSlide={slide} next={next} onFinish={onNext} />
    </Scene>
  );
}
