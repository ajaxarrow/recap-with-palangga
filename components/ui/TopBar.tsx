import { recap } from "@/content/recap";

type Props = {
  showMenu: boolean;
  onMenu: () => void;
  showSong: boolean;
  playing: boolean;
  onToggleSong: () => void;
};

export function PlayPauseIcon({ playing, className = "" }: { playing: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      {playing ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5.200 19 12 8 18.800z" />}
    </svg>
  );
}

// "Back to menu" on the left, the small music control on the right.
export default function TopBar({ showMenu, onMenu, showSong, playing, onToggleSong }: Props) {
  const chip = "pointer-events-auto flex h-11 items-center justify-center rounded-full border border-maroon/30 bg-cream text-maroon shadow-[0_3px_8px_rgb(92_21_33/0.14)]";
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-[calc(env(safe-area-inset-top)+0.6rem)]">
      {showMenu ? (
        <button type="button" onClick={onMenu} aria-label={recap.labels.backToMenuLong} className={`${chip} gap-1.5 pr-4 pl-3 text-[15px]`}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.500 5.500 8 12l6.500 6.500" />
          </svg>
          {recap.labels.backToMenu}
        </button>
      ) : (
        <span />
      )}
      {showSong && (
        <button type="button" onClick={onToggleSong} aria-label={playing ? recap.labels.pause : recap.labels.play} className={`${chip} w-11`}>
          <PlayPauseIcon playing={playing} className="h-4.5 w-4.5" />
        </button>
      )}
    </div>
  );
}
