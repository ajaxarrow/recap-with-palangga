import { recap } from "@/content/recap";
import Carousel from "../ui/Carousel";
import NextButton from "../ui/NextButton";
import Scene from "../ui/Scene";
import { Food, Hobbies, OurSong, Plans, Spots } from "./wrapped/Cards";

export default function Wrapped({ onNext, playing }: { onNext: () => void; playing: boolean }) {
  const { title, next } = recap.wrapped;
  return (
    <Scene label={title}>
      <h1 data-scene-focus tabIndex={-1} className="shrink-0 text-center text-[28px] leading-tight italic">
        {title}
      </h1>
      <Carousel
        label={title}
        slides={[<Spots key="spots" />, <Hobbies key="hobbies" />, <Food key="food" />, <OurSong key="song" playing={playing} />, <Plans key="plans" />]}
      />
      <div className="shrink-0">
        <NextButton label={next} onClick={onNext} />
      </div>
    </Scene>
  );
}
