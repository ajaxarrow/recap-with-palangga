import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

// Counts up through a text one letter at a time, with little rests at commas
// and full stops, like someone typing. "finish" jumps to the end.
export function useTyping(text: string, go: boolean) {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const count = reduce ? text.length : typed;
  const done = count >= text.length;

  useEffect(() => {
    if (!go || done) return;
    const before = text[count - 1];
    const wait = /[.!?]/.test(before ?? "") ? 380 : before === "\n" ? 420 : before === "," ? 180 : 30;
    const timer = window.setTimeout(() => setTyped(count + 1), wait);
    return () => window.clearTimeout(timer);
  }, [go, done, count, text]);

  const finish = useCallback(() => setTyped(text.length), [text]);
  return { count, done, finish };
}
