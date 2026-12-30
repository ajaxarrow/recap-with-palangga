import { recap } from "@/content/recap";

// Downloads everything the site needs before she sees it, and keeps it in
// memory so no scene has to wait or download again.

type Task = {
  size: number; // bytes, estimated until the server says otherwise
  loaded: number;
  run: () => Promise<void>;
};

const AT_ONCE = 5;
const STALL_MS = 12_000; // give up on a download that sends nothing for this long

const files = new Map<string, string>(); // file path -> blob: URL
const held: HTMLImageElement[] = []; // keeps decoded photos from being dropped
const songListeners = new Set<(url: string) => void>();
const tasks: Task[] = [];
let settled = 0;
let started = false;

const photoList = () => {
  const { memories, wrapped, song } = recap;
  const photos = [
    ...memories.photos,
    wrapped.spot.photo,
    ...wrapped.thing.photos,
    wrapped.movie.photo,
    wrapped.portrait.photo,
    wrapped.blooper.photo,
    wrapped.business.photo,
    song.photo,
  ];
  return [...new Set<string>([...photos.map((p) => p.src), song.cover])];
};

async function download(url: string, task: Task) {
  const abort = new AbortController();
  let timer = window.setTimeout(() => abort.abort(), STALL_MS);
  try {
    const res = await fetch(url, { signal: abort.signal });
    if (!res.ok || !res.body) throw new Error(`${res.status} ${url}`);
    task.size = Number(res.headers.get("content-length")) || task.size;
    const reader = res.body.getReader();
    const parts: BlobPart[] = [];
    task.loaded = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => abort.abort(), STALL_MS);
      parts.push(value);
      task.loaded += value.byteLength;
    }
    return new Blob(parts, { type: res.headers.get("content-type") ?? "" });
  } finally {
    window.clearTimeout(timer);
  }
}

async function decode(url: string) {
  const img = new Image();
  img.src = url;
  await img.decode();
  held.push(img);
}

function add(size: number, work: (task: Task) => Promise<void>) {
  const task: Task = { size, loaded: 0, run: () => work(task) };
  tasks.push(task);
}

function buildTasks() {
  // fonts
  for (const face of ['400 1em "Lora"', 'italic 400 1em "Lora"', '500 1em "Caveat"']) {
    add(25_000, async () => {
      await document.fonts.load(face);
    });
  }
  // the tulips and three.js
  add(140_000, async () => {
    await import("@/components/scenes/tulips/startBouquet");
  });
  // the song
  add(3_800_000, async (task) => {
    const url = URL.createObjectURL(await download(recap.song.file, task));
    files.set(recap.song.file, url);
    songListeners.forEach((listener) => listener(url));
  });
  // photos
  for (const src of photoList()) {
    add(80_000, async (task) => {
      const url = URL.createObjectURL(await download(src, task));
      await decode(url);
      files.set(src, url);
    });
  }
}

export function startPreload() {
  if (started) return;
  started = true;
  buildTasks();

  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const task = tasks[next++];
      // one retry, then carry on without it
      await task.run().catch(() => task.run()).catch(() => {});
      task.loaded = task.size;
      settled++;
    }
  };
  for (let i = 0; i < AT_ONCE; i++) void worker();
}

/** How far along we are, from 0 to 1, weighted by size. */
export function preloadProgress() {
  let loaded = 0;
  let total = 0;
  for (const t of tasks) {
    loaded += Math.min(t.loaded, t.size);
    total += t.size;
  }
  return total ? loaded / total : 0;
}

export const preloadDone = () => started && settled === tasks.length;

/** The in-memory copy of a file, or its normal address if it is not ready. */
export const assetUrl = (path: string) => files.get(path) ?? path;

/** Calls back once the song is in memory. */
export function onSongReady(listener: (url: string) => void) {
  const url = files.get(recap.song.file);
  if (url) listener(url);
  else songListeners.add(listener);
  return () => {
    songListeners.delete(listener);
  };
}
