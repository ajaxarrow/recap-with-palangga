"use client";

import { useState, type ReactNode } from "react";
import { recap } from "@/content/recap";
import { Divider, DoodleHeart, Heart } from "../../ui/Hearts";
import Paper from "../../ui/Paper";
import { PlayPauseIcon } from "../../ui/TopBar";

// The five "wrapped" cards. Same paper family, different layouts.
function Card({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <Paper tight className="flex-1" innerClassName="py-2 short:py-1">
      <div className="soft-scroll flex min-h-0 flex-1 flex-col px-5 py-3 short:py-1">
        <h2 className="shrink-0 text-center text-[23px] leading-tight text-maroon italic">{title}</h2>
        <div className="my-auto shrink-0 py-3 short:py-1.5">{children}</div>
        <p className="shrink-0 text-center font-hand text-[22px] leading-tight text-balance text-ink-soft">{note}</p>
      </div>
    </Paper>
  );
}

// A ranked list.
export function Spots() {
  const { title, items, note } = recap.wrapped.spots;
  return (
    <Card title={title} note={note}>
      <ol className="divide-y divide-dashed divide-rose">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-4 py-3 short:py-2">
            <span aria-hidden className="relative grid h-12 w-12 shrink-0 place-items-center">
              <Heart className={`absolute inset-0 h-12 w-12 ${i === 0 ? "text-maroon" : "text-rose-pale"}`} />
              <span className={`relative -mt-1 text-lg ${i === 0 ? "text-cream" : "text-maroon"}`}>{i + 1}</span>
            </span>
            <span className="text-[18px] leading-snug">{item}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

// Taped index-card notes joined by a dotted trail.
export function Hobbies() {
  const { title, items, note } = recap.wrapped.hobbies;
  const place = ["mr-5 -rotate-2", "ml-5 rotate-2", "mr-3 -rotate-1"];
  return (
    <Card title={title} note={note}>
      <ul className="flex flex-col">
        {items.map((item, i) => (
          <li key={item} className="flex flex-col">
            {i > 0 && (
              <svg aria-hidden viewBox="0 0 100 24" className="mx-auto h-6 w-24 text-rose short:h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round">
                <path d={i % 2 ? "M20 2C30 20 65 4 80 22" : "M80 2C70 20 35 4 20 22"} />
              </svg>
            )}
            <span className={`relative block border border-rose-pale bg-white px-3 py-4 short:py-2.5 text-center text-[18px] leading-snug shadow-[0_3px_8px_rgb(92_21_33/0.12)] ${place[i % 3]}`}>
              <span aria-hidden className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-3 bg-rose/50" />
              {item}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// A little menu card.
export function Food() {
  const { title, courses, note } = recap.wrapped.food;
  return (
    <Card title={title} note={note}>
      <div className="border border-maroon/50 p-1">
        <dl className="border border-maroon/30 px-3 py-4 text-center short:py-2">
          {courses.map((c, i) => (
            <div key={c.course}>
              {i > 0 && <Divider className="py-2 short:py-0.5" />}
              <dt className="text-[15px] text-ink-soft italic">{c.course}</dt>
              <dd className="mt-1 text-[19px] leading-snug">{c.dish}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}

// A record label.
export function OurSong({ playing }: { playing: boolean }) {
  const { title, note, nowPlaying } = recap.wrapped.song;
  return (
    <Card title={title} note={note}>
      <div className="relative mx-auto grid aspect-square w-full max-w-[240px] short:max-w-[200px] place-items-center rounded-full bg-[repeating-radial-gradient(circle,#3b0f17_0_2px,#4d1620_3px_4px)] shadow-[0_8px_18px_rgb(92_21_33/0.3)]">
        <div className="paper-grain grid h-[66%] w-[66%] content-center justify-items-center gap-1 rounded-full px-3 text-center">
          <p className="text-[17px] leading-tight">{recap.song.title}</p>
          <span aria-hidden className="my-1 h-3 w-3 rounded-full bg-maroon" />
          <p className="text-[15px] leading-tight text-ink-soft italic">{recap.song.artist}</p>
        </div>
      </div>
      {playing && (
        <p className="mt-3 flex items-center justify-center gap-2 text-[15px] text-maroon">
          <PlayPauseIcon playing={false} className="h-3 w-3" />
          {nowPlaying}
        </p>
      )}
    </Card>
  );
}

// A checklist she can tick.
export function Plans() {
  const { title, items, note } = recap.wrapped.plans;
  const [done, setDone] = useState<string[]>([]);
  return (
    <Card title={title} note={note}>
      <ul>
        {items.map((item) => {
          const checked = done.includes(item);
          return (
            <li key={item} className="border-b border-rose/60">
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => setDone((d) => (checked ? d.filter((x) => x !== item) : [...d, item]))}
                className="flex min-h-13 short:min-h-11 w-full items-center gap-3 text-left text-[18px]"
              >
                <span aria-hidden className="relative h-6 w-6 shrink-0 rounded-[5px] border-2 border-maroon">
                  {checked && <Heart className="absolute -top-1 -right-1.5 h-7 w-7 text-maroon" />}
                </span>
                {item}
              </button>
            </li>
          );
        })}
      </ul>
      <DoodleHeart className="mx-auto mt-3 h-6 w-7 text-rose" />
    </Card>
  );
}
