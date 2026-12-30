import { recap } from "@/content/recap";
import { burstFrom } from "@/lib/burst";
import AssetImg from "../ui/AssetImg";
import { PlayPauseIcon } from "../ui/TopBar";

type Props = {
  out: boolean;
  playing: boolean;
  onTap: () => void;
};

// Album sleeve with a record that slides out and spins while the song plays.
export default function Vinyl({ out, playing, onTap }: Props) {
  const { cover, coverAlt } = recap.song;
  const label = !out ? recap.letterTwo.tapToPlay : playing ? recap.labels.pause : recap.labels.play;

  return (
    <button
      type="button"
      onClick={(e) => {
        onTap(); // first, so the song starts inside the tap
        if (!out) burstFrom(e.currentTarget, 14);
      }}
      aria-label={label}
      className={`relative mx-auto block aspect-square rounded-sm transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${out ? "w-[46%] -translate-x-[24%]" : "w-[74%]"}`}
    >
      <span
        aria-hidden
        className={`absolute inset-[3%] transition-transform delay-150 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${out ? "translate-x-[58%]" : "translate-x-0"}`}
      >
        <span
          data-testid="record"
          className="record-spin grid h-full w-full place-items-center rounded-full bg-[repeating-radial-gradient(circle,#2a0b10_0_2px,#451520_3px_4px)] shadow-[0_6px_14px_rgb(74_18_28/0.35)]"
          style={{ animationPlayState: playing ? "running" : "paused" }}
        >
          <span className="relative grid h-[38%] w-[38%] place-items-center rounded-full bg-rose-pale">
            <span className="absolute top-[14%] h-1.5 w-1/2 rounded-full bg-maroon" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream ring-1 ring-ink" />
          </span>
        </span>
      </span>
      <span className="absolute inset-0 overflow-hidden rounded-sm border-[5px] border-white bg-rose-pale shadow-[0_8px_18px_rgb(92_21_33/0.28)]">
        <AssetImg src={cover} alt={coverAlt} className="h-full w-full object-cover" />
      </span>
      {out && (
        <span aria-hidden className="absolute -right-2 -bottom-2 grid h-11 w-11 place-items-center rounded-full bg-maroon text-cream shadow-md">
          <PlayPauseIcon playing={playing} className="h-4.5 w-4.5" />
        </span>
      )}
    </button>
  );
}
