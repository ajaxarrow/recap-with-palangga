"use client";

import { useRef, useState } from "react";
import { recap } from "@/content/recap";
import type { Song } from "../useSong";
import { Bow, PixelHeart, TulipDoodle } from "../ui/Decor";
import FadingLetter from "../ui/FadingLetter";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Print from "../ui/Print";
import Reveal from "../ui/Reveal";
import Scene from "../ui/Scene";
import Vinyl from "./Vinyl";

export default function LetterTwo({ song, onNext }: { song: Song; onNext: () => void }) {
  const [open, setOpen] = useState(song.started);
  const scroller = useRef<HTMLDivElement>(null);
  const { title, tapToPlay, greeting, highlight, paragraphs, signOff, signature, songBlocked, next } = recap.letterTwo;

  const tap = () => {
    if (open) song.toggle();
    else {
      song.play(); // must stay inside the tap for iOS Safari
      setOpen(true);
    }
  };

  return (
    <Scene label={recap.menu.letterTwo}>
      <Paper edge="scallop" className="flex-1" innerClassName="py-4">
        <PixelHeart className="pointer-events-none absolute top-5 left-5 z-10 w-4 text-rose" />
        <TulipDoodle className="pointer-events-none absolute top-4 right-4 z-10 w-5 rotate-12 text-maroon" />
        <div ref={scroller} tabIndex={0} aria-label={recap.menu.letterTwo} className="soft-scroll flex min-h-0 flex-1 flex-col overflow-x-hidden px-6 pt-6 pb-4 [mask-image:linear-gradient(transparent,black_26px)]">
          <div className={open ? "" : "my-auto"}>
            <h1 data-scene-focus tabIndex={-1} className={open ? "sr-only" : "pb-8 text-center text-[28px] italic"}>
              {title}
            </h1>
            <Vinyl out={open} playing={song.playing} onTap={tap} />
            <div className="pt-4 text-center">
              <p className="text-[18px] leading-tight">{recap.song.title}</p>
              <p className="text-[15px] text-ink-soft italic">{recap.song.artist}</p>
            </div>
            {!open && (
              <p aria-hidden onClick={tap} className="cursor-pointer py-6 text-center font-hand text-[30px] text-maroon">
                {tapToPlay}
              </p>
            )}
            <p role="status" className="text-center text-[15px] text-maroon">
              {song.failed ? songBlocked : ""}
            </p>
            {open && (
              <div className="pt-5">
                <Reveal root={scroller} delay={0.6}>
                  <div className="relative mb-10">
                    <Print photo={recap.song.photo} tilt={2} className="h-60 short:h-48" />
                    <Bow className="absolute -bottom-2 left-1/2 w-12 -translate-x-1/2 text-maroon" />
                  </div>
                </Reveal>
                <FadingLetter root={scroller} greeting={greeting} paragraphs={paragraphs} signOff={signOff} signature={signature} highlight={highlight} delay={4}>
                  <NextButton label={next} onClick={onNext} />
                </FadingLetter>
              </div>
            )}
          </div>
        </div>
      </Paper>
    </Scene>
  );
}
