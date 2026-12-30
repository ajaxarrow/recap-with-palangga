import { recap } from "@/content/recap";
import { Bow, PixelHeart, Stamp, TulipDoodle } from "../../ui/Decor";
import { DoodleHeart, Heart } from "../../ui/Hearts";
import Print from "../../ui/Print";
import Card from "./Card";

const hand = "shrink-0 text-center font-hand text-[25px] leading-[1.1] text-balance";

// A postcard with a stamp.
export function Spot() {
  const { title, photo } = recap.wrapped.spot;
  return (
    <Card title={title}>
      <div className="relative my-auto flex h-full min-h-56 flex-col justify-center gap-8 short:gap-3">
        <Print photo={photo} tilt={-2} className="-mx-3 max-h-64 flex-1" />
        <div className="flex shrink-0 items-center gap-3 border-t border-dashed border-rose pt-6 short:pt-3">
          <p className="flex-1 text-center font-hand text-[36px] leading-[1.05] text-balance text-maroon short:text-[29px]">{photo.caption}</p>
          <Stamp className="w-12 shrink-0 rotate-6" />
        </div>
      </div>
    </Card>
  );
}

// Two prints overlapping, one caption.
export function Thing() {
  const { title, photos, caption } = recap.wrapped.thing;
  return (
    <Card title={title} tone="rose" edge="scallop">
      <div className="flex min-h-64 flex-1 flex-col justify-center">
        <Print photo={photos[0]} tilt={-4} className="max-h-60 flex-1 -translate-x-2" />
        <Print photo={photos[1]} tilt={4} className="z-10 -mt-3 max-h-60 flex-1 translate-x-2" />
      </div>
      <p className={`${hand} pt-2`}>
        {caption} <Heart className="inline h-4 w-4 text-maroon" />
      </p>
    </Card>
  );
}

// A cinema ticket.
export function Movie() {
  const { title, ticket, photo } = recap.wrapped.movie;
  return (
    <Card title={title} tone="maroon">
      <div className="my-auto flex h-full max-h-[440px] min-h-60 flex-col rounded-lg bg-cream p-3 text-ink">
        <Print photo={photo} tape={false} className="-mx-1.5 max-h-60 flex-1" />
        <div className="relative -mx-3 my-2 border-t-2 border-dashed border-rose">
          <span aria-hidden className="absolute -top-2.5 -left-1 h-5 w-5 rounded-full bg-maroon" />
          <span aria-hidden className="absolute -top-2.5 -right-1 h-5 w-5 rounded-full bg-maroon" />
        </div>
        <p className="my-auto text-center font-hand text-[33px] leading-[1.05] text-balance text-maroon short:text-[27px]">{photo.caption}</p>
        <p className="flex shrink-0 items-center justify-center gap-2 pt-1 text-[15px] text-maroon italic">
          <PixelHeart className="w-3.5" />
          {ticket}
          <PixelHeart className="w-3.5" />
        </p>
      </div>
    </Card>
  );
}

// The favourite picture: a quiet, formal mount.
export function Portrait() {
  const { title, photo } = recap.wrapped.portrait;
  return (
    <Card title={title}>
      <div className="flex min-h-56 flex-1 flex-col border border-maroon/55 p-1">
        <div className="flex min-h-0 flex-1 flex-col border border-maroon/25 px-2 pt-3 pb-2">
          <Print photo={photo} tape={false} className="flex-1" />
          <Bow className="mx-auto mt-2 w-9 shrink-0 text-maroon short:hidden" />
          <p className="shrink-0 pt-1 text-center text-[15px] leading-snug text-balance italic">{photo.caption}</p>
        </div>
      </div>
    </Card>
  );
}

// Crooked and silly.
export function Blooper() {
  const { title, doodle, photo } = recap.wrapped.blooper;
  return (
    <Card title={title} tone="rose">
      <div className="relative my-auto flex h-full max-h-[440px] min-h-56 rotate-3 flex-col bg-white px-3 pt-3 pb-2 shadow-[0_6px_14px_rgb(92_21_33/0.24)]">
        <Print photo={photo} tape={false} className="flex-1" />
        <p className={`${hand} pt-2`}>{photo.caption}</p>
        <span aria-hidden className="absolute -top-2 -right-1 rotate-12 rounded-full bg-maroon px-3 py-1 font-hand text-[22px] leading-none text-cream">
          {doodle}
        </span>
        <DoodleHeart className="absolute -bottom-3 -left-3 w-9 -rotate-12 text-maroon" />
      </div>
    </Card>
  );
}

// A shop price tag on a string.
export function Business() {
  const { title, photo } = recap.wrapped.business;
  return (
    <Card title={title} edge="scallop">
      <svg aria-hidden viewBox="0 0 80 20" className="mx-auto h-5 w-20 shrink-0 text-maroon" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 2C24 2 34 8 40 19 46 8 56 2 76 2" />
      </svg>
      <div className="relative flex min-h-56 flex-1 flex-col bg-rose-pale px-3 pt-6 pb-3 [clip-path:polygon(18%_0,82%_0,100%_10%,100%_100%,0_100%,0_10%)]">
        <span aria-hidden className="absolute top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cream ring-2 ring-maroon" />
        <Print photo={photo} tape={false} tilt={1.5} className="flex-1" />
        <p className="shrink-0 pt-2 text-center font-hand text-[22px] leading-[1.1] text-balance">{photo.caption}</p>
        <TulipDoodle className="absolute top-6 right-7 w-4 rotate-12 text-maroon" />
      </div>
    </Card>
  );
}
