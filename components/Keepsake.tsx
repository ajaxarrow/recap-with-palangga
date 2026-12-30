"use client";

import { AnimatePresence } from "motion/react";
import { useCallback, useState } from "react";
import LetterOne from "./scenes/LetterOne";
import LetterTwo from "./scenes/LetterTwo";
import Loading from "./scenes/Loading";
import Memories from "./scenes/Memories";
import Menu, { type Chapter } from "./scenes/Menu";
import Tulips from "./scenes/Tulips";
import Wrapped from "./scenes/Wrapped";
import FloatingHearts from "./ui/FloatingHearts";
import TopBar from "./ui/TopBar";
import { useSong } from "./useSong";

type SceneName = "loading" | Chapter | "menu";

export default function Keepsake() {
  const [scene, setScene] = useState<SceneName>("loading");
  const [seenMenu, setSeenMenu] = useState(false);
  const [run, setRun] = useState(0);
  const [audioRef, song] = useSong();

  const goToMenu = () => {
    setSeenMenu(true);
    setScene("menu");
  };
  const start = useCallback(() => setScene("letterOne"), []);
  const replay = () => {
    song.stop();
    setSeenMenu(false);
    setRun((n) => n + 1);
    setScene("loading");
  };

  return (
    <main className="relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden">
      <FloatingHearts />
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => song.setPlaying(true)}
        onPause={() => song.setPlaying(false)}
      />
      <TopBar
        showMenu={seenMenu && scene !== "menu"}
        onMenu={goToMenu}
        showSong={song.started}
        playing={song.playing}
        onToggleSong={song.toggle}
      />
      <AnimatePresence mode="wait">
        <div key={`${scene}-${run}`} className="contents">
          {scene === "loading" && <Loading onDone={start} />}
          {scene === "letterOne" && <LetterOne onNext={() => setScene("memories")} />}
          {scene === "memories" && <Memories onNext={() => setScene("wrapped")} />}
          {scene === "wrapped" && <Wrapped playing={song.playing} onNext={() => setScene("letterTwo")} />}
          {scene === "letterTwo" && <LetterTwo song={song} onNext={() => setScene("tulips")} />}
          {scene === "tulips" && <Tulips onNext={goToMenu} />}
          {scene === "menu" && <Menu onOpen={setScene} onReplay={replay} />}
        </div>
      </AnimatePresence>
    </main>
  );
}
