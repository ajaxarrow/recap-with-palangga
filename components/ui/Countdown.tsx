"use client";

import { useEffect, useState } from "react";
import { recap } from "@/content/recap";

const two = (n: number) => String(n).padStart(2, "0");

// Counts down to midnight in the Philippines, then turns into a welcome.
export default function Countdown() {
  const { newYear, countdown, arrived } = recap.menu;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const left = Math.max(0, Math.ceil((new Date(newYear).getTime() - now) / 1000));
  if (left === 0) return <p className="text-center text-[18px] text-maroon italic">{arrived}</p>;

  const parts = [
    [Math.floor(left / 3600), "hr"],
    [Math.floor(left / 60) % 60, "min"],
    [left % 60, "sec"],
  ] as const;
  return (
    <div role="timer" className="text-center">
      <p className="text-[15px] text-ink-soft">{countdown}</p>
      <p className="flex items-baseline justify-center gap-3 pt-0.5 text-maroon">
        {parts.map(([n, unit]) => (
          <span key={unit}>
            <span className="text-[27px] leading-tight tabular-nums">{two(n)}</span>
            <span className="pl-1 text-[15px] italic">{unit}</span>
          </span>
        ))}
      </p>
    </div>
  );
}
