import { recap } from "@/content/recap";
import AssetImg from "../ui/AssetImg";
import Countdown from "../ui/Countdown";
import { Bow, TulipDoodle } from "../ui/Decor";
import { Divider, DoodleHeart, Heart } from "../ui/Hearts";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";

export type Chapter = "letterOne" | "memories" | "wrapped" | "letterTwo" | "tulips";

const chapters: Chapter[] = ["letterOne", "memories", "wrapped", "letterTwo", "tulips"];

export default function Menu({ onOpen, onReplay }: { onOpen: (c: Chapter) => void; onReplay: () => void }) {
  const { menu } = recap;
  return (
    <Scene label={menu.title}>
      <Paper edge="scallop" className="flex-1" innerClassName="py-4">
        <Bow className="absolute -top-2 left-1/2 w-20 -translate-x-1/2 text-maroon" />
        <TulipDoodle className="pointer-events-none absolute top-6 left-6 w-7 -rotate-12 text-rose" />
        <TulipDoodle className="pointer-events-none absolute top-6 right-6 w-7 rotate-12 text-maroon" />
        <div className="soft-scroll flex min-h-0 flex-1 flex-col px-7 py-5 short:py-2">
          <div className="my-auto">
            <div className="relative mx-auto mt-5 w-[62%] short:mt-3 rotate-[-2deg] border-[6px] border-white bg-rose-pale shadow-[0_8px_18px_rgb(92_21_33/0.28)] short:w-[46%]">
              <AssetImg src={menu.photo.src} alt={menu.photo.alt} className="block aspect-[5/4] w-full object-cover object-[50%_78%]" />
              <DoodleHeart className="absolute -right-6 -bottom-4 h-9 w-10 rotate-12 text-maroon" />
            </div>
            <h1 data-scene-focus tabIndex={-1} className="pt-6 text-center font-hand text-[42px] whitespace-pre-line text-maroon short:pt-3 short:text-[34px] leading-[0.95]">
              {menu.title}
            </h1>
            <div className="pt-2">
              <Countdown />
            </div>
            <nav aria-label={menu.title} className="pt-3 short:pt-2">
              <ul>
                {chapters.map((c) => (
                  <li key={c} className="border-b border-dashed border-rose">
                    <button type="button" onClick={() => onOpen(c)} className="group flex min-h-12 short:min-h-11 w-full items-center gap-3 py-1.5 text-left text-[18px] leading-tight">
                      <Heart className="h-3.5 w-3.5 shrink-0 text-rose group-hover:text-maroon" />
                      <span className="flex-1 text-balance">{menu[c]}</span>
                      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 text-maroon transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5.500 15.500 12 9 18.500" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <Divider className="py-3 short:py-1.5" />
            <button type="button" onClick={onReplay} className="mx-auto flex min-h-12 items-center gap-2 rounded-full border border-maroon px-6 text-[17px] text-maroon italic hover:bg-rose-pale">
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4h4" />
              </svg>
              {menu.playAgain}
            </button>
          </div>
        </div>
      </Paper>
    </Scene>
  );
}
