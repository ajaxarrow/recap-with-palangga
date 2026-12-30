"use client";

import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import { Bow, PixelHeart, TulipDoodle } from "../ui/Decor";
import { DoodleHeart } from "../ui/Hearts";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Print from "../ui/Print";
import Scene from "../ui/Scene";

// Card styles repeat in turn so the row does not look all the same.
const styles = [
  { tone: "cream", edge: "deckle", Sticker: Bow },
  { tone: "rose", edge: "scallop", Sticker: PixelHeart },
  { tone: "cream", edge: "scallop", Sticker: DoodleHeart },
  { tone: "maroon", edge: "deckle", Sticker: TulipDoodle },
] as const;

export default function Memories({ onNext }: { onNext: () => void }) {
  const { title, hint, photos, next } = recap.memories;

  const slide = (i: number) => {
    const photo = photos[i];
    const { tone, edge, Sticker } = styles[i % styles.length];
    const long = photo.caption.length > 60;
    const dark = tone === "maroon";
    return (
      <Paper tight tone={tone} edge={edge} className="flex-1" innerClassName="px-4 pt-11 pb-4 short:pt-9 short:pb-3">
        <figure className={`flex min-h-0 flex-1 flex-col ${dark ? "text-cream" : ""}`}>
          <Print photo={photo} tilt={i % 2 ? 0.8 : -0.8} className="flex-1" />
          <figcaption
            className={`flex min-h-16 shrink-0 items-center justify-center px-1 pt-2 text-center font-hand leading-[1.1] text-balance ${long ? "text-[22px] short:text-[20px]" : "text-[27px]"}`}
          >
            {photo.caption}
          </figcaption>
        </figure>
        <Sticker className={`pointer-events-none absolute top-3 right-4 h-6 w-6 rotate-12 short:top-2 ${dark ? "text-rose-pale" : "text-maroon"}`} />
      </Paper>
    );
  };

  return (
    <Scene label={title}>
      <header className="shrink-0 text-center">
        <h1 data-scene-focus tabIndex={-1} className="text-[25px] leading-tight text-balance italic short:text-[21px]">
          {title}
        </h1>
        <p className="text-[15px] text-ink-soft short:hidden">{hint}</p>
      </header>
      <Carousel label={title} count={photos.length} renderSlide={slide} />
      <div className="shrink-0">
        <NextButton label={next} onClick={onNext} />
      </div>
    </Scene>
  );
}
