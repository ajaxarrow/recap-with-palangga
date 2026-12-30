"use client";

import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import NextButton from "../ui/NextButton";
import Scene from "../ui/Scene";
import { Blooper, Business, Movie, Portrait, Spot, Thing } from "./wrapped/PhotoCards";
import SongCard from "./wrapped/SongCard";

const cards = [Spot, Thing, Movie, Portrait, Blooper, Business];

export default function Wrapped({ onNext, playing }: { onNext: () => void; playing: boolean }) {
  const { title, next } = recap.wrapped;

  const slide = (i: number) => {
    const PhotoCard = cards[i];
    return PhotoCard ? <PhotoCard /> : <SongCard playing={playing} />;
  };

  return (
    <Scene label={title}>
      <h1 data-scene-focus tabIndex={-1} className="shrink-0 text-center text-[27px] leading-tight italic short:text-[22px]">
        {title}
      </h1>
      <Carousel label={title} count={cards.length + 1} renderSlide={slide} />
      <div className="shrink-0">
        <NextButton label={next} onClick={onNext} />
      </div>
    </Scene>
  );
}
