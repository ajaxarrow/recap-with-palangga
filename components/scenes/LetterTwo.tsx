"use client";

import { useRef, useState } from "react";
import { recap } from "@/content/recap";
import type { Song } from "../useSong";
import Letter from "../ui/Letter";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";
import Vinyl from "./Vinyl";

export default function LetterTwo({ song, onNext }: { song: Song; onNext: () => void }) {
  const [open, setOpen] = useState(song.started);
  const scroller = useRef<HTMLDivElement>(null);
  const { title, tapToPlay, greeting, paragraphs, signOff, signature, songBlocked, next } = recap.letterTwo;

  const tap = () => {
    if (open) song.toggle();
    else {
      song.play(); // must stay inside the tap for iOS Safari
      setOpen(true);
    }
  };

  return (
    <Scene label={recap.menu.letterTwo}>
      <Paper className="flex-1" innerClassName="py-3">
        <div ref={scroller} tabIndex={0} aria-label={recap.menu.letterTwo} className="soft-scroll flex min-h-0 flex-1 flex-col overflow-x-hidden px-6 py-4">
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
              <p aria-hidden className="pt-6 text-center font-hand text-[30px] text-maroon">
                {tapToPlay}
              </p>
            )}
            <p role="status" className="text-center text-[15px] text-maroon">
              {song.failed ? songBlocked : ""}
            </p>
            {open && (
              <div className="pt-5">
                <Letter root={scroller} greeting={greeting} paragraphs={paragraphs} signOff={signOff} signature={signature} delay={0.7} />
                <div className="pt-7 pb-1">
                  <NextButton label={next} onClick={onNext} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Paper>
    </Scene>
  );
}
