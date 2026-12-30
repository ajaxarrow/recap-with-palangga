import AssetImg from "./AssetImg";

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

type Props = {
  photo: Photo;
  tilt?: number;
  tape?: boolean;
  className?: string;
};

// A white-bordered photo print that keeps the photo's own shape, so nothing is
// cropped. It grows to fit whatever space its parent gives it.
export default function Print({ photo, tilt = 0, tape = true, className = "" }: Props) {
  const ratio = photo.width / photo.height;
  return (
    <div className={`[container-type:size] relative min-h-0 ${className}`}>
      <div className="absolute inset-0 grid place-items-center">
        <div
          data-print
          className="relative border-[5px] border-white bg-rose-pale shadow-[0_4px_12px_rgb(92_21_33/0.28)]"
          style={{ width: `min(100cqw, calc(100cqh * ${ratio}))`, aspectRatio: ratio, rotate: `${tilt}deg` }}
        >
          <AssetImg src={photo.src} alt={photo.alt} className="absolute inset-0 h-full w-full object-contain" />
          {tape && <Tape />}
        </div>
      </div>
    </div>
  );
}

export function Tape({ className = "-top-3 left-1/2 -translate-x-1/2 -rotate-3" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-5 w-16 bg-rose/65 ${className}`}
      style={{ clipPath: "polygon(4% 0,100% 6%,96% 34%,100% 66%,95% 100%,0 94%,4% 62%,0 30%)" }}
    />
  );
}
