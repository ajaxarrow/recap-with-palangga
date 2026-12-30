import { PIXEL_HEART_PATH } from "@/lib/heartPixels";
import { HEART_PATH } from "./Hearts";

// Small stickers, stamps and doodles. All purely decorative.
export function PixelHeart({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 7 6" className={className} fill="currentColor" shapeRendering="crispEdges">
      <path d={PIXEL_HEART_PATH} />
    </svg>
  );
}

export function Bow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 32" className={className} fill="currentColor">
      <path d="M22 12C14 2 3 1 3 9s11 9 19 3Zm4 0C34 2 45 1 45 9s-11 9-19 3Z" />
      <path d="M21 15 12 30l6-2 3 3 5-16Zm6 0 9 15-6-2-3 3-5-16Z" opacity=".85" />
      <rect x="20" y="8" width="8" height="9" rx="3" />
    </svg>
  );
}

export function TulipDoodle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 6c3 2 5 3 8-3 3 6 5 5 8 3 2 10-1 17-8 17S6 16 8 6Z" />
      <path d="M16 23v22M16 40C9 39 5 33 5 28c6 1 10 5 11 10M16 36c6-1 9-6 10-10-6 1-9 4-10 8" />
    </svg>
  );
}

export function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 48" className={className}>
      <rect x="2" y="2" width="36" height="44" fill="#fcf6ee" stroke="#fcf6ee" strokeWidth="4" strokeDasharray="1 5" strokeLinecap="round" />
      <rect x="6" y="6" width="28" height="36" fill="#7a1f2e" />
      <path d={HEART_PATH} transform="translate(8.8 12.5) scale(.93)" fill="#ecd0cd" />
    </svg>
  );
}
