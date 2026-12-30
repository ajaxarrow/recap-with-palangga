import Image from "next/image";
import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import { Heart } from "../ui/Hearts";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";

export default function Highlights({ onNext }: { onNext: () => void }) {
  const { title, hint, photos, next } = recap.highlights;

  const slides = photos.map((photo, i) => (
    <Paper key={photo.src} tight className="flex-1" innerClassName="px-5 pt-8 pb-4">
      <figure className={`relative flex min-h-0 flex-1 flex-col ${i % 2 ? "rotate-[0.8deg]" : "-rotate-[0.8deg]"}`}>
        <span
          aria-hidden
          className={`absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 bg-rose/55 ${i % 2 ? "rotate-3" : "-rotate-3"}`}
          style={{ clipPath: "polygon(4% 0,100% 6%,96% 34%,100% 66%,95% 100%,0 94%,4% 62%,0 30%)" }}
        />
        <div className="relative min-h-0 flex-1 bg-rose-pale outline-[6px] outline-white shadow-[0_3px_10px_rgb(92_21_33/0.2)]">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 430px) 90vw, 380px" loading={i < 2 ? "eager" : "lazy"} draggable={false} className="object-cover" />
        </div>
        <figcaption className="flex min-h-18 shrink-0 items-center justify-center pt-3 text-center font-hand text-[26px] leading-tight text-balance">
          {photo.caption}
        </figcaption>
      </figure>
    </Paper>
  ));

  return (
    <Scene label={title}>
      <header className="shrink-0 text-center">
        <h1 data-scene-focus tabIndex={-1} className="flex items-center justify-center gap-2 text-[28px] leading-tight italic">
          {title}
          <Heart className="h-4 w-4 text-maroon" />
        </h1>
        <p className="text-[15px] text-ink-soft">{hint}</p>
      </header>
      <Carousel label={title} slides={slides} />
      <div className="shrink-0">
        <NextButton label={next} onClick={onNext} />
      </div>
    </Scene>
  );
}
