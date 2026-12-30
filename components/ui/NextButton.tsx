"use client";

import { useState } from "react";
import { burstFrom } from "@/lib/burst";
import { Heart } from "./Hearts";

// A ribbon-shaped button with a heart that beats.
const ribbon = "polygon(0 0,100% 0,calc(100% - 14px) 50%,100% 100%,0 100%,14px 50%)";

export default function NextButton({ label, onClick }: { label: string; onClick: () => void }) {
  const [tapped, setTapped] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => {
        burstFrom(e.currentTarget, 8);
        setTapped(true);
        onClick();
      }}
      className="group mx-auto block max-w-full rounded-sm drop-shadow-[0_5px_7px_rgb(92_21_33/0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-px"
    >
      <span
        className="block bg-maroon px-7 py-1.5 text-cream group-hover:bg-maroon-dark"
        style={{ clipPath: ribbon }}
      >
        <span className="flex min-h-11 items-center gap-2.5 border-y border-dashed border-cream/45 px-2 text-[17px] italic">
          {label}
          <Heart className={`h-4 w-4 shrink-0 text-rose-pale ${tapped ? "heart-tap" : "heart-rest"}`} />
        </span>
      </span>
    </button>
  );
}
