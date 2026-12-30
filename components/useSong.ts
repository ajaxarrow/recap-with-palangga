"use client";

import { useCallback, useRef, useState } from "react";

// Controls the single <audio> element that lives above all the scenes.
export function useSong() {
  const audio = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Call this directly from a tap handler so iOS Safari allows the sound.
  const play = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    setStarted(true);
    setFailed(false);
    if (el.error) el.load();
    el.play().catch(() => {
      setPlaying(false);
      setFailed(true);
    });
  }, []);

  const toggle = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) play();
    else el.pause();
  }, [play]);

  const stop = useCallback(() => {
    const el = audio.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setStarted(false);
    setPlaying(false);
    setFailed(false);
  }, []);

  // The ref is returned apart from the state, which is safe to read while rendering.
  return [audio, { started, playing, failed, setPlaying, play, toggle, stop }] as const;
}

export type Song = ReturnType<typeof useSong>[1];
