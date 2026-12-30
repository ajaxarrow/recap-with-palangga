import { recap } from "@/content/recap";
import { PixelHeart } from "../../ui/Decor";
import { PlayPauseIcon } from "../../ui/TopBar";
import Card from "./Card";

// A record label.
export default function SongCard({ playing }: { playing: boolean }) {
  const { title, nowPlaying } = recap.wrapped.song;
  return (
    <Card title={title} tone="maroon" edge="scallop">
      <div className="my-auto py-2">
        <div className="relative mx-auto grid aspect-square w-full max-w-[250px] place-items-center rounded-full bg-[repeating-radial-gradient(circle,#210609_0_2px,#38101a_3px_4px)] shadow-[0_8px_20px_rgb(0_0_0/0.4)] short:max-w-[210px]">
          <div className="paper-grain grid h-[64%] w-[64%] content-center justify-items-center gap-1 rounded-full px-3 text-center text-ink">
            <p className="text-[19px] leading-tight">{recap.song.title}</p>
            <span aria-hidden className="my-1 h-3 w-3 rounded-full bg-maroon" />
            <p className="text-[15px] leading-tight text-ink-soft italic">{recap.song.artist}</p>
          </div>
        </div>
        <div className="flex justify-center gap-3 pt-4 text-rose-pale">
          <PixelHeart className="w-4" />
          <PixelHeart className="w-5" />
          <PixelHeart className="w-4" />
        </div>
        {playing && (
          <p className="mt-3 flex items-center justify-center gap-2 text-[15px]">
            <PlayPauseIcon playing={false} className="h-3 w-3" />
            {nowPlaying}
          </p>
        )}
      </div>
    </Card>
  );
}
