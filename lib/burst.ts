import { PIXEL_HEART_PATH } from "./heartPixels";

const colors = ["#7a1f2e", "#c0606c", "#d9929a", "#a3334a"];

// A little shower of hearts from one point. Skipped when motion is reduced.
export function burstHearts(x: number, y: number, count = 9) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ns = "http://www.w3.org/2000/svg";

  for (let i = 0; i < count; i++) {
    const heart = document.createElementNS(ns, "svg");
    const size = 10 + Math.random() * 12;
    heart.setAttribute("viewBox", "0 0 7 6");
    heart.setAttribute("aria-hidden", "true");
    heart.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;pointer-events:none;z-index:50;fill:${colors[i % colors.length]};filter:drop-shadow(0 0 1px #fcf6ee)`;
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", PIXEL_HEART_PATH);
    heart.appendChild(path);
    document.body.appendChild(heart);

    const angle = -Math.PI / 2 + (i / (count - 1 || 1) - 0.5) * Math.PI * 1.5;
    const reach = 44 + Math.random() * 56;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach;
    heart.animate(
      [
        { transform: "translate(0,0) scale(.4)", opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx * 1.15}px,${dy + 34}px) scale(.8)`, opacity: 0 },
      ],
      { duration: 800 + Math.random() * 300, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" },
    ).onfinish = () => heart.remove();
  }
}

export function burstFrom(el: Element, count?: number) {
  const r = el.getBoundingClientRect();
  burstHearts(r.left + r.width / 2, r.top + r.height / 2, count);
}
