import type { ReactNode } from "react";
import { DoodleHeart } from "./Hearts";

// "Love, Axl" at the end of a letter.
export default function SignOff({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-end justify-end gap-3 pt-1 pr-1 font-hand text-[32px] leading-[1.05] text-maroon">
      <DoodleHeart className="mb-1 h-6 w-7 -rotate-12 text-rose" />
      <span>{children}</span>
    </p>
  );
}
