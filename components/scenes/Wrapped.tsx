"use client";

import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import Scene from "../ui/Scene";
import { Blooper, Business, Movie, Portrait, Spot, Thing } from "./wrapped/PhotoCards";

const cards = [Spot, Thing, Movie, Portrait, Blooper, Business];

export default function Wrapped({ onNext }: { onNext: () => void }) {
  const { title, hint, next } = recap.wrapped;

  const slide = (i: number) => {
    const PhotoCard = cards[i];
    return <PhotoCard />;
  };

  return (
    <Scene label={title}>
      <div className="shrink-0 text-center">
        <h1 data-scene-focus tabIndex={-1} className="text-[27px] leading-tight italic short:text-[22px]">
          {title}
        </h1>
        <p className="text-[15px] text-ink-soft short:hidden">{hint}</p>
      </div>
      <Carousel label={title} count={cards.length} renderSlide={slide} next={next} onFinish={onNext} />
    </Scene>
  );
}
