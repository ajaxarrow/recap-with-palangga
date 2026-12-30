"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { recap } from "@/content/recap";
import Letter from "../ui/Letter";
import NextButton from "../ui/NextButton";
import Paper from "../ui/Paper";
import Scene from "../ui/Scene";
import Envelope from "./Envelope";

function OpenedLetter({ onNext }: { onNext: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const { greeting, paragraphs, signOff, signature, next } = recap.letterOne;

  useEffect(() => scroller.current?.focus({ preventScroll: true }), []);

  return (
    <Paper className="flex-1" innerClassName="py-3">
      <div ref={scroller} tabIndex={0} aria-label={recap.menu.letterOne} className="soft-scroll flex min-h-0 flex-1 flex-col px-6 py-4 short:py-1">
        <div className="my-auto">
          <Letter root={scroller} greeting={greeting} paragraphs={paragraphs} signOff={signOff} signature={signature} />
          <div className="pt-7 pb-1">
            <NextButton label={next} onClick={onNext} />
          </div>
        </div>
      </div>
    </Paper>
  );
}

export default function LetterOne({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false);
  const handleOpened = useCallback(() => setOpened(true), []);

  return (
    <Scene label={recap.menu.letterOne}>
      {opened ? <OpenedLetter onNext={onNext} /> : <Envelope onOpened={handleOpened} />}
    </Scene>
  );
}
