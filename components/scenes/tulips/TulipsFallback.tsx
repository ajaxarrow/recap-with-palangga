import { recap } from "@/content/recap";

// A still picture of the same bouquet, for phones that cannot draw it live.
export default function TulipsFallback({ label }: { label: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={recap.tulips.still} alt={label} data-testid="tulips-fallback" className="h-full w-full object-contain" />
  );
}
