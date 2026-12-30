"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { recap } from "@/content/recap";
import { burstFrom, burstHearts } from "@/lib/burst";
import type { startBouquet } from "./startBouquet";
import TulipsFallback from "./TulipsFallback";

// three.js lives in its own chunk, which the loader has already fetched.
export default function Bouquet({ onFallback }: { onFallback: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const controls = useRef<ReturnType<typeof startBouquet> | null>(null);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const label = recap.tulips.bouquetLabel;

  useEffect(() => {
    if (failed) return;
    let gone = false;
    import("./startBouquet")
      .then((mod) => {
        if (gone || !host.current) return;
        controls.current = mod.startBouquet({
          host: host.current,
          still: !!reduce,
          word: recap.tulips.word,
          onBloom: (x, y) => burstHearts(x, y, 7),
          onLost: () => setFailed(true),
        });
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      controls.current?.dispose();
      controls.current = null;
    };
  }, [reduce, failed]);

  useEffect(() => {
    if (failed) onFallback();
  }, [failed, onFallback]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      controls.current?.rotate(e.key === "ArrowLeft" ? -0.25 : 0.25);
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      burstFrom(e.currentTarget, 9);
    }
  };

  if (failed) {
    return (
      <div className="absolute inset-0">
        <TulipsFallback label={label} />
      </div>
    );
  }
  return <div ref={host} role="img" aria-label={label} tabIndex={0} onKeyDown={onKeyDown} className="absolute inset-0" />;
}
