import { recap } from "@/content/recap";
import AssetImg from "../../ui/AssetImg";
import DateStamp from "../../ui/DateStamp";
import { Bow, PixelHeart, TulipDoodle } from "../../ui/Decor";
import { DoodleHeart, HEART_PATH } from "../../ui/Hearts";
import Paper from "../../ui/Paper";
import Print, { type Photo } from "../../ui/Print";

export type Memory = Photo & {
  date?: string;
  look: "print" | "polaroid" | "full" | "wide" | "film" | "phone" | "special";
  /** which part of the photo to keep when it fills the card */
  focus?: string;
  /** puts the caption at the top of a full photo */
  captionTop?: boolean;
  badge?: "candle" | "year" | "heart";
};

type Look = { memory: Memory; index: number };

const stickers = [Bow, PixelHeart, DoodleHeart, TulipDoodle];

function Sticker({ index, className = "" }: { index: number; className?: string }) {
  const Icon = stickers[index % stickers.length];
  return <Icon className={`pointer-events-none h-7 w-7 rotate-12 ${className}`} />;
}

// date on the left, a small drawing on the right
function Top({ memory, index, className = "text-maroon" }: Look & { className?: string }) {
  return (
    <div className={`flex min-h-8 shrink-0 items-center justify-between ${className}`}>
      {memory.date ? <DateStamp date={memory.date} /> : <span />}
      <Sticker index={index} />
    </div>
  );
}

const size = (text: string) => (text.length > 60 ? "text-[22px] short:text-[20px]" : "text-[29px] short:text-[26px]");
const hand = "text-center font-hand leading-[1.12] text-balance";

function PrintLook({ memory, index }: Look) {
  return (
    <Paper tight tone={index % 2 ? "rose" : "cream"} edge={index % 2 ? "scallop" : "deckle"} className="flex-1" innerClassName="px-6 pt-5 pb-5 short:pt-4 short:pb-4">
      <Top memory={memory} index={index} />
      <Print photo={memory} tilt={index % 2 ? 0.9 : -0.9} className="my-5 flex-1 short:my-3" />
      <p className={`${hand} ${size(memory.caption)} shrink-0`}>{memory.caption}</p>
    </Paper>
  );
}

// An instant photo with the caption written on its border.
function PolaroidLook({ memory, index }: Look) {
  const ratio = memory.width / memory.height;
  return (
    <Paper tight tone={index % 4 ? "rose" : "cream"} edge="scallop" className="flex-1" innerClassName="px-6 pt-6 pb-6 short:pt-5 short:pb-4">
      <Top memory={memory} index={index} />
      <div className="relative mt-4 min-h-0 flex-1 [container-type:size] short:mt-2">
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={`relative flex flex-col bg-white p-2.5 text-ink shadow-[0_8px_20px_rgb(92_21_33/0.3)] ${index % 4 ? "rotate-[2.2deg]" : "-rotate-[2.2deg]"}`}
            style={{ width: `min(100cqw, calc((100cqh - 100px) * ${ratio} + 20px))` }}
          >
            <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-rose/65" />
            <AssetImg src={memory.src} alt={memory.alt} className="block w-full" />
            <p className={`${hand} ${memory.caption.length > 60 ? "text-[19px]" : "text-[26px] short:text-[23px]"} flex min-h-[72px] items-center justify-center`}>{memory.caption}</p>
          </div>
        </div>
      </div>
    </Paper>
  );
}

// The photo fills the card, with the caption on a strip of paper.
function FullLook({ memory, index }: Look) {
  return (
    <div className="relative min-h-0 flex-1">
      <div className="paper-shadow-tight absolute inset-0">
        <div className="h-full w-full rounded-lg border-[7px] border-white bg-rose-pale">
          <AssetImg src={memory.src} alt={memory.alt} className="h-full w-full rounded-[2px] object-cover" style={{ objectPosition: memory.focus }} />
        </div>
      </div>
      <div className={`absolute inset-x-5 ${memory.captionTop ? "top-6" : "bottom-6"}`}>
        <div className="paper-shadow-tight">
          <div className={`paper-grain rounded-[3px] px-4 pt-3 pb-3.5 text-ink ${index % 2 ? "rotate-1" : "-rotate-1"}`}>
            <div className="flex items-center justify-between pb-1.5 text-maroon">
              {memory.date && <DateStamp date={memory.date} />}
              <Sticker index={index} className="!h-6 !w-6" />
            </div>
            <p className={`${hand} ${memory.caption.length > 60 ? "text-[23px]" : "text-[28px] short:text-[24px]"}`}>{memory.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// A wide photo runs across the whole card, with room for a big caption.
function WideLook({ memory, index }: Look) {
  return (
    <Paper tight tone={index % 2 ? "rose" : "cream"} edge="scallop" className="flex-1" innerClassName="px-6 py-6 short:py-4">
      <Top memory={memory} index={index} />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-9 short:gap-4">
        <AssetImg src={memory.src} alt={memory.alt} className="-mx-3 block w-[calc(100%+1.5rem)] max-w-none -rotate-1 border-[6px] border-white shadow-[0_6px_16px_rgb(92_21_33/0.28)]" />
        <p className={`${hand} text-maroon ${memory.caption.length > 18 ? "text-[36px] short:text-[29px]" : "text-[44px] short:text-[34px]"}`}>{memory.caption}</p>
      </div>
    </Paper>
  );
}

// A strip of film, for the movie date.
function FilmLook({ memory, index }: Look) {
  const ratio = memory.width / memory.height;
  const holes = "w-3.5 shrink-0 bg-[repeating-linear-gradient(#f6dcd6_0_9px,transparent_9px_20px)]";
  return (
    <Paper tight tone="rose" edge="deckle" className="flex-1" innerClassName="px-5 pt-5 pb-5 short:pt-4 short:pb-3">
      <Top memory={memory} index={index} />
      <div className="my-4 min-h-0 flex-1 [container-type:size] short:my-2">
        <div className="grid h-full place-items-center">
          <div className="flex rotate-1 gap-2 bg-[#2a0b10] px-2 shadow-[0_8px_20px_rgb(92_21_33/0.35)]" style={{ height: `min(100cqh, calc((100cqw - 60px) / ${ratio}))` }}>
            <span aria-hidden className={holes} />
            <AssetImg src={memory.src} alt={memory.alt} className="h-full w-auto py-2" style={{ aspectRatio: ratio }} />
            <span aria-hidden className={holes} />
          </div>
        </div>
      </div>
      <p className={`${hand} ${size(memory.caption)} shrink-0`}>{memory.caption}</p>
    </Paper>
  );
}

// A video call, shown in a little phone.
function PhoneLook({ memory, index }: Look) {
  const ratio = memory.width / memory.height;
  return (
    <Paper tight tone={index % 2 ? "rose" : "cream"} edge="scallop" className="flex-1" innerClassName="px-6 pt-5 pb-5 short:pt-4 short:pb-4">
      <Top memory={memory} index={index} />
      <div className="my-4 min-h-0 flex-1 [container-type:size] short:my-2">
        <div className="grid h-full place-items-center">
          <div className="-rotate-2 overflow-hidden rounded-[22px] border-[6px] border-[#2a0b10] bg-[#2a0b10] shadow-[0_8px_20px_rgb(92_21_33/0.35)]" style={{ height: `min(100cqh, calc((100cqw - 12px) / ${ratio}))`, aspectRatio: ratio }}>
            <AssetImg src={memory.src} alt={memory.alt} className="h-full w-full rounded-[15px] object-cover" />
          </div>
        </div>
      </div>
      <p className={`${hand} ${size(memory.caption)} shrink-0`}>{memory.caption}</p>
    </Paper>
  );
}

function Badge({ kind }: { kind: NonNullable<Memory["badge"]> }) {
  if (kind === "candle")
    return (
      <svg aria-hidden viewBox="0 0 48 60" className="h-[60px] w-12 drop-shadow-[0_2px_2px_rgb(42_11_16/0.5)]">
        <path className="candle-flame" d="M24 2c6 8 8 11 8 15a8 8 0 0 1-16 0c0-4 2-7 8-15Z" fill="#ffc98a" />
        <path d="M24 10c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" fill="#fff4e0" />
        <rect x="18" y="26" width="12" height="32" rx="2" fill="#fcf6ee" />
        <path d="m18 36 12-6v6l-12 6Zm0 13 12-6v6l-12 6Z" fill="#c98a8f" />
      </svg>
    );
  return (
    <span className="relative grid h-[68px] w-[68px] place-items-center drop-shadow-[0_3px_3px_rgb(42_11_16/0.45)]">
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0">
        <path d="M50 4c9-1 14 6 21 9s17 4 19 13-1 14 3 24-3 16-7 23-4 16-14 18-14 1-23 5-16-2-22-7-15-4-19-13 1-15-3-24 2-15 6-22 4-17 14-20 16-5 25-6Z" fill="#ecc3c1" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#7a1f2e" strokeOpacity=".45" strokeWidth="2" />
        {kind === "heart" && <path d={HEART_PATH} transform="translate(27.500 28) scale(1.900)" fill="#7a1f2e" />}
      </svg>
      {kind === "year" && <span className="relative text-center text-[15px] leading-[1.05] text-maroon italic">{recap.memories.yearSeal}</span>}
    </span>
  );
}

// The big days: maroon, framed, with a seal or a candle.
function SpecialLook({ memory }: Look) {
  const wide = memory.width > memory.height;
  return (
    <Paper tight tone="maroon" edge="scallop" className="flex-1" innerClassName="px-6 pt-6 pb-6 text-cream short:pt-5 short:pb-4">
      <div className="flex min-h-8 shrink-0 items-center justify-between text-rose-pale">
        {memory.date ? <DateStamp date={memory.date} /> : <TulipDoodle className="h-8 w-7 -rotate-12" />}
        <Bow className="h-8 w-11 rotate-6" />
      </div>
      <div className={`relative my-5 flex min-h-0 flex-col short:my-3 ${wide ? "flex-[1.3]" : "flex-1"}`}>
        <Print photo={memory} tape={false} className={`flex-1 ${wide ? "-mx-3" : ""}`} />
        {memory.badge && (
          <span className="absolute -bottom-4 left-1/2 z-10 -translate-x-1/2">
            <Badge kind={memory.badge} />
          </span>
        )}
      </div>
      <p className={`${hand} shrink-0 pt-3 ${wide ? "pb-6 text-[42px] short:pb-0 short:text-[32px]" : memory.caption.length > 60 ? "text-[23px] short:text-[20px]" : "text-[30px] short:text-[25px]"}`}>{memory.caption}</p>
    </Paper>
  );
}

const looks = { print: PrintLook, polaroid: PolaroidLook, full: FullLook, wide: WideLook, film: FilmLook, phone: PhoneLook, special: SpecialLook };

export default function MemoryCard(props: Look) {
  const Look = looks[props.memory.look];
  return <Look {...props} />;
}
